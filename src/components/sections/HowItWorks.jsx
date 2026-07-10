import SectionHeading from "../ui/SectionHeading";
import { steps } from "../../data/content";
import "./HowItWorks.css";

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="how-it-works section">
      <div className="container">
        <SectionHeading
          eyebrow={steps.eyebrow}
          title={steps.title}
          subtitle={steps.subtitle}
          align="center"
        />

        <div className="how-it-works__grid">
          {steps.items.map((step, index) => (
            <div key={step.number} className="how-it-works__step">
              <div className="how-it-works__number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < steps.items.length - 1 && <span className="how-it-works__line" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
