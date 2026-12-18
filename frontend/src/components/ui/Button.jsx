import "./ui.css";

// variant: "primary" | "ghost"   ·   size: "md" | "lg"
// Si recibe href se renderiza como <a>; si no, como <button>.
export default function Button({ variant = "primary", size = "md", href, children, className = "", ...rest }) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
