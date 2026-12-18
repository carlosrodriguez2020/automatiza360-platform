import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Reveal from "../ui/Reveal";
import { howItWorks } from "../../data/content";

export default function HowItWorks() {
  return (
    <section className="section section--alt" id="como-funciona">
      <Container>
        <SectionTitle eyebrow={howItWorks.eyebrow} title={howItWorks.title} />
        <ol className="steps">
          {howItWorks.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} className="step">
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
