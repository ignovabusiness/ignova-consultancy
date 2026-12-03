import { describe, expect, it } from "vitest";
import { startMotion, type MotionEnv } from "./motion";

/** A stand-in element: just a class list. */
const el = (...classes: string[]) => {
  const set = new Set(classes);
  return { classList: { add: (c: string) => void set.add(c), remove: (c: string) => void set.delete(c), contains: (c: string) => set.has(c) } as unknown as DOMTokenList, has: (c: string) => set.has(c) };
};

/** A browser in miniature: reduced motion on or off, an observer that records what it watches, print events. */
function fakeEnv({ reduce = false, observer = true } = {}) {
  const root = el();
  const items = [el(), el(), el("in")];
  const watched = new Set<unknown>();
  let callback: IntersectionObserverCallback = () => {};
  const listeners: Record<string, (() => void)[]> = { change: [], beforeprint: [] };
  const reducedMotion = {
    matches: reduce,
    addEventListener: (_: string, fn: () => void) => listeners.change.push(fn),
    removeEventListener: (_: string, fn: () => void) => (listeners.change = listeners.change.filter((f) => f !== fn)),
  };
  class Observer {
    constructor(cb: IntersectionObserverCallback) {
      callback = cb;
    }
    observe(t: unknown) {
      watched.add(t);
    }
    unobserve(t: unknown) {
      watched.delete(t);
    }
    disconnect() {
      watched.clear();
    }
  }
  const env: MotionEnv = {
    root,
    targets: () => items,
    reducedMotion: reducedMotion as unknown as MotionEnv["reducedMotion"],
    Observer: observer ? (Observer as unknown as typeof IntersectionObserver) : undefined,
    on: (type, fn) => listeners[type].push(fn),
    off: (type, fn) => (listeners[type] = listeners[type].filter((f) => f !== fn)),
  };
  const enter = (i: number) => callback([{ isIntersecting: true, target: items[i] } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
  const fire = (type: "change" | "beforeprint") => listeners[type].forEach((f) => f());
  return { env, root, items, watched, reducedMotion, enter, fire, listeners };
}

describe("Home motion", () => {
  it("adds motion and watches what has not yet arrived", () => {
    const f = fakeEnv();
    startMotion(f.env);
    expect(f.root.has("motion")).toBe(true);
    expect(f.watched.size).toBe(2);
    expect(f.items.some((i) => i.has("in") && f.watched.has(i))).toBe(false);
  });

  it("brings each part in as it enters the window, once", () => {
    const f = fakeEnv();
    startMotion(f.env);
    f.enter(0);
    expect(f.items[0].has("in")).toBe(true);
    expect(f.items[1].has("in")).toBe(false);
    expect(f.watched.has(f.items[0])).toBe(false);
  });

  it("does nothing to hide anything for a reader who asked for reduced motion", () => {
    const f = fakeEnv({ reduce: true });
    startMotion(f.env);
    expect(f.root.has("motion")).toBe(false);
    expect(f.items.every((i) => i.has("in"))).toBe(true);
  });

  it("settles at once when reduced motion is asked for while the page is open", () => {
    const f = fakeEnv();
    startMotion(f.env);
    f.reducedMotion.matches = true;
    f.fire("change");
    expect(f.root.has("motion")).toBe(false);
    expect(f.items.every((i) => i.has("in"))).toBe(true);
  });

  it("shows everything before printing", () => {
    const f = fakeEnv();
    startMotion(f.env);
    f.fire("beforeprint");
    expect(f.root.has("motion")).toBe(false);
    expect(f.items.every((i) => i.has("in"))).toBe(true);
  });

  it("leaves the page settled and stops listening when Home is left", () => {
    const f = fakeEnv();
    const stop = startMotion(f.env);
    stop();
    expect(f.root.has("motion")).toBe(false);
    expect(f.listeners.change).toHaveLength(0);
    expect(f.listeners.beforeprint).toHaveLength(0);
  });

  it("never adds motion in a browser that cannot tell when something scrolls into view", () => {
    const f = fakeEnv({ observer: false });
    startMotion(f.env);
    expect(f.root.has("motion")).toBe(false);
  });
});
