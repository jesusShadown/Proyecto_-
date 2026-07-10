import { footer } from "../../data/content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-col">
          <span className="footer__brand">{footer.brand}</span>
          <p>{footer.tagline}</p>
        </div>

        <div className="footer__columns">
          {footer.columns.map((col) => (
            <div key={col.title} className="footer__column">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>{footer.copyright}</p>
      </div>
    </footer>
  );
}
