import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";
import { useCases } from "../../data/content";
import "./UseCases.css";

export default function UseCases() {
  return (
    <section id="casos-de-uso" className="use-cases section section--alt">
      <div className="container">
        <SectionHeading eyebrow={useCases.eyebrow} title={useCases.title} subtitle={useCases.subtitle} />

        <div className="use-cases__grid">
          {useCases.items.map((item) => (
            <div key={item.title} className="use-cases__card card">
              <Icon name={item.icon} size={22} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
