import Icon from "./Icon";
import "./Button.css";

/**
 * Botón reutilizable. variant: "primary" | "secondary" | "ghost"
 * Renderiza <a> si recibe href, o <button> en caso contrario.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  icon,
  className = "",
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
