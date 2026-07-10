import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";
import { benefits } from "../../data/content";
import "./Benefits.css";

export default function Benefits() {
  return (
    <section id="beneficios" className="benefits section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow={benefits.eyebrow}
          title={benefits.title}
          subtitle={benefits.subtitle}
          align="center"
        />

        <div className="benefits__grid">
          {benefits.items.map((item) => (
            <div key={item.title} className="benefits__card card">
              <div className="benefits__icon">
                <Icon name={item.icon} size={24} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
