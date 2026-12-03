import { Label, reveal } from "./plates";

export type EngagementStep = { label: string; text: string };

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
