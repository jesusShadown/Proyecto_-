import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";
import { problems } from "../../data/content";
import "./Problems.css";

export default function Problems() {
  return (
    <section className="problems section">
      <div className="container">
        <SectionHeading eyebrow={problems.eyebrow} title={problems.title} subtitle={problems.subtitle} />

        <div className="problems__grid">
          {problems.items.map((item) => (
            <div key={item.title} className="problems__card card">
              <div className="problems__icon">
                <Icon name={item.icon} size={22} />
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
