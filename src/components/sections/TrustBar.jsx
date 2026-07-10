import { trustMetrics } from "../../data/content";
import "./TrustBar.css";

export default function TrustBar() {
  return (
    <section className="trust-bar section--tight">
      <div className="container trust-bar__grid">
        {trustMetrics.map((metric) => (
          <div key={metric.label} className="trust-bar__item">
            <span className="trust-bar__value gradient-text">{metric.value}</span>
            <span className="trust-bar__label">{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
