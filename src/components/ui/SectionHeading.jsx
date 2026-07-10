/**
 * Encabezado de sección reutilizable: eyebrow + título + subtítulo.
 * align: "left" | "center"
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  return (
    <div className={`section-heading ${align === "center" ? "section-heading--center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <h2>{title}</h2>}
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
