import { useState } from "react";
import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";
import { faq } from "../../data/content";
import "./FAQ.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="faq section section--alt">
      <div className="container faq__inner">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />

        <div className="faq__list">
          {faq.items.map((item, index) => {
            const isOpen = index === openIndex;
            return (
              <div key={item.question} className={`faq__item ${isOpen ? "faq__item--open" : ""}`}>
                <button
                  className="faq__question"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <Icon name="chevronDown" size={20} className="faq__chevron" />
                </button>
                <div className="faq__answer-wrap">
                  <p className="faq__answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
