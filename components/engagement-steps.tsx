import { Label, Opener, Plate, reveal } from "./plates";

export type EngagementStep = { label: string; text: string };

/** How we work with you: the four stages, in order, in the Founder's words on Home (DEC-394; contractions kept, DEC-386). */
export const WORK_STEPS: readonly EngagementStep[] = [
  {
    label: "Engage",
    text: "We offer a free 30-minute introductory call to get to know you. We're happy to offer advice, and there is no obligation to proceed further if your question is answered, or you don't feel we are the right fit for your business.",
  },
  {
    label: "Discover",
    text: "If you feel we're the right fit, we will book in a free 60-minute discovery call to discuss a specific problem, need or project in depth. We will come back to you with a high-level Statement of Work within 5 working days with no obligation to proceed. We will work with you until you are happy with the proposal.",
  },
  {
    label: "Delivery",
    text: "We will engage with your stakeholders and deliver the work that was identified through discovery. We will work on this until you are happy, as long as it remains in the scope of the proposal.",
  },
  {
    label: "Improvement",
    text: "Alongside the delivery, we will document any continuous improvement opportunities we find along the way and provide them to you in a report after closure.",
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
          <p className="muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** The white strip after the steps: consultancy by the hour (the Product Manager's wording on main). */
export function HourlyNote() {
  return (
    <div className="hourly" {...reveal()}>
      <Label>Hourly consultancy</Label>
      <p className="muted">We also offer consultancy at an hourly rate, which may better suit clients who need advice or small pieces of work.</p>
    </div>
  );
}

/**
 * "How we work with you" as one chalk plate (Home, the Services hub and Book; DEC-402): the heading, the four steps and
 * the hourly note, the same words everywhere. A page may add a label above the heading (the hub's "How it works").
 */
export function HowWeWork({ id, label }: { id?: string; label?: string }) {
  return (
    <Plate theme="chalk" id={id}>
      <div className="wrap">
        <Opener label={label} heading="How we work with you" />
        <EngagementSteps steps={WORK_STEPS} />
        <HourlyNote />
      </div>
    </Plate>
  );
}
