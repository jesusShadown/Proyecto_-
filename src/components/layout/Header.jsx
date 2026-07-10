import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { nav, BOOKING_URL } from "../../data/content";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#" className="header__brand">
          {nav.brand}
        </a>

        <nav className={`header__nav ${menuOpen ? "header__nav--open" : ""}`}>
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <Button href={BOOKING_URL} size="md" className="header__nav-cta">
            {nav.cta}
          </Button>
        </nav>

        <button
          className={`header__toggle ${menuOpen ? "header__toggle--open" : ""}`}
          aria-label="Abrir menú"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
