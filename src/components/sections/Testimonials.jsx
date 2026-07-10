import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";
import { testimonials } from "../../data/content";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section id="testimonios" className="testimonials section">
      <div className="container">
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} align="center" />

        <div className="testimonials__grid">
          {testimonials.items.map((item) => (
            <div key={item.name} className="testimonials__card card">
              <Icon name="quote" size={26} className="testimonials__quote-icon" />
              <p className="testimonials__quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="testimonials__author">
                <span className="testimonials__avatar">{item.name.charAt(0)}</span>
                <div>
                  <p className="testimonials__name">{item.name}</p>
                  <p className="testimonials__role">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
