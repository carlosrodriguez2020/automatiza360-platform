import "./ui.css";
import Icon from "./Icon";
import Reveal from "./Reveal";

// Rejilla de tarjetas con icono, título y texto. Reutilizada en Problemas, Beneficios y Casos de uso.
// layout: "grid--3" (3 columnas) | "grid--2" (2 columnas)
export default function FeatureCards({ items, layout = "grid--3" }) {
  return (
    <div className={`grid ${layout}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 80}>
          <article className="card">
            <span className="icon-box"><Icon name={item.icon} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
