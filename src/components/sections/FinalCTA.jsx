import Button from "../ui/Button";
import { finalCta, BOOKING_URL } from "../../data/content";
import "./FinalCTA.css";

export default function FinalCTA() {
  return (
    <section className="final-cta section">
      <div className="container">
        <div className="final-cta__panel">
          <div className="glow final-cta__glow" />
          <h2>{finalCta.title}</h2>
          <p>{finalCta.subtitle}</p>
          <Button href={BOOKING_URL} size="lg" icon="arrowRight">
            {finalCta.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
