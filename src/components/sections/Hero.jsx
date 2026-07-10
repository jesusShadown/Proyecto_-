import Button from "../ui/Button";
import AutomationFlow from "../ui/AutomationFlow";
import { hero, BOOKING_URL } from "../../data/content";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero section">
      <div className="glow hero__glow-1" />
      <div className="glow hero__glow-2" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="hero__title">
            {hero.titleStart} <span className="gradient-text">{hero.titleHighlight}</span>
          </h1>
          <p className="hero__subtitle">{hero.subtitle}</p>

          <div className="hero__actions">
            <Button href={BOOKING_URL} size="lg" icon="arrowRight">
              {hero.ctaPrimary}
            </Button>
            <Button href="#como-funciona" variant="secondary" size="lg" icon="play">
              {hero.ctaSecondary}
            </Button>
          </div>

          <p className="hero__trust-line text-muted">{hero.trustLine}</p>
        </div>

        <div className="hero__visual">
          <AutomationFlow />
        </div>
      </div>
    </section>
  );
}
