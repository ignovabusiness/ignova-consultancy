import { Label, Opener, Plate, reveal } from "./plates";
import { Keep, keepTogether } from "./keep";

/** A stage; its cost is shown when a set gives one (on all of its stages, or none: DEC-403 C3). */
export type EngagementStep = { label: string; text: string; cost?: string };

/**
 * How we work with you: the four stages, in order, in 07's words with each stage's cost to the client (DEC-403 S4 and
 * C3, design a88aea74; "discovery session", "five working days"; contractions kept, DEC-386). Every stage has a cost, so
 * every card shows one; if one ever has none, the line comes off all of them.
 */
export const WORK_STEPS: readonly EngagementStep[] = [
  {
    label: "Engage",
    text: "A free 30-minute introductory call to understand your business and what you're looking to achieve. We're happy to offer initial guidance, with no obligation to proceed if your question is answered or you decide we're not the right fit.",
    cost: "Free",
  },
  {
    label: "Discover",
    text: "A free 60-minute discovery session to explore your specific challenge, requirements and desired outcomes. If you want to proceed, Ignova will provide a Statement of Work within five working days. We'll discuss and refine this with you before any commitment is made.",
    cost: "Free",
  },
  {
    label: "Delivery",
    text: "Once the Statement of Work is signed, we work with your stakeholders to deliver the agreed activities and outcomes. Progress, responsibilities and any changes to scope are managed throughout the engagement.",
    cost: "As agreed in the Statement of Work",
  },
  {
    label: "Improvement",
    text: "We identify and document additional improvement opportunities throughout the engagement. On completion, we provide a summary of findings and recommendations for future consideration.",
    cost: "Included",
  },
];

/**
 * The engagement steps as Home shows them ("How we work with you", design e7; shared by DEC-402): even white cards,
 * numbered, two by two from 768px and in a row from 1200px, arriving one after another. The numbers are decoration
 * (an ordered list already tells a screen reader the order). Styles: .steps-even in app/plates.css.
 */
export function EngagementSteps({ steps, stagger = 120 }: { steps: readonly EngagementStep[]; stagger?: number }) {
  return (
    <ol className="steps-even">
      {steps.map((step, i) => (
        <li className="step-card" key={step.label} {...reveal(i * stagger)}>
          <span className="step-num" aria-hidden="true">
            {i + 1}
          </span>
          <Label as="h3" square={false} className="small-label">
            {step.label}
          </Label>
          <p className="muted">{keepTogether(step.text)}</p>
          {step.cost && <p className="step-cost">Cost: {keepTogether(step.cost)}</p>}
        </li>
      ))}
    </ol>
  );
}

/** The hourly note's words on the Services hub and Book (07's words, DEC-403 S4). */
export const HOURLY_TEXT =
  "Consultancy is available on an hourly basis for clients who need ad-hoc advice or small works. The work and expected time commitment are agreed before it begins.";

/** The white strip after the steps: consultancy by the hour. */
export function HourlyNote({ text = HOURLY_TEXT }: { text?: string }) {
  return (
    <div className="hourly" {...reveal()}>
      <Label>Hourly consultancy</Label>
      <p className="muted">
        <Keep>{text}</Keep>
      </p>
    </div>
  );
}

/**
 * "How we work with you" as one chalk plate (Home, the Services hub and Book; DEC-402): the heading, the four steps and
 * the hourly note. The hub and Book show WORK_STEPS and HOURLY_TEXT; Home passes the Founder's own wording of
 * 4 December 2026 (no cost lines). A page may add a label above the heading (the hub's "How it works").
 */
export function HowWeWork({ id, label, steps = WORK_STEPS, hourly = HOURLY_TEXT }: { id?: string; label?: string; steps?: readonly EngagementStep[]; hourly?: string }) {
  return (
    <Plate theme="chalk" id={id}>
      <div className="wrap">
        <Opener label={label} heading="How we work with you" />
        <EngagementSteps steps={steps} />
        <HourlyNote text={hourly} />
      </div>
    </Plate>
  );
}
