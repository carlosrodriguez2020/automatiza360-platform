import { useState } from "react";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import { faq } from "../../data/content";

export default function Faq() {
  // Guarda cuál pregunta está abierta (null = ninguna). Solo una abierta a la vez.
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex((current) => (current === i ? null : i));

  return (
    <section className="section section--alt" id="faq">
      <Container>
        <SectionTitle eyebrow={faq.eyebrow} title={faq.title} />
        <Reveal className="faq">
          {faq.items.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className={`faq__item ${open ? "is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-btn-${i}`}
                    onClick={() => toggle(i)}
                  >
                    {item.q}
                    <Icon name="plus" size={20} className="faq__icon" />
                  </button>
                </h3>
                <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} className="faq__panel">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
