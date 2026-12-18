import "./ui.css";
import Reveal from "./Reveal";

// Encabezado estándar de sección: etiqueta + título + subtítulo opcional.
export default function SectionTitle({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <Reveal className={`section-title section-title--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  );
}
