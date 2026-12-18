import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Reveal from "../ui/Reveal";
import { testimonials } from "../../data/content";

export default function Testimonials() {
  return (
    <section className="section" id="testimonios">
      <Container>
        <SectionTitle eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <div className="grid grid--3">
          {testimonials.items.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="quote card">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span className="quote__avatar" aria-hidden="true">{t.name[0]}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
