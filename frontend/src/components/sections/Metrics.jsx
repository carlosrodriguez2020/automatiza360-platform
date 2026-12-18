import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { metrics } from "../../data/content";

export default function Metrics() {
  return (
    <section className="metrics" aria-label="Resultados">
      <Container>
        <Reveal className="metrics__panel">
          {metrics.map((m) => (
            <div key={m.label} className="metrics__item">
              <strong className="gradient-text">{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
