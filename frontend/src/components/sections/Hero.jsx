import Container from "../ui/Container";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { hero } from "../../data/content";
import "./hero.css";

// Separa el titular para resaltar la frase clave con degradado.
function HeroTitle() {
  const [before, after] = hero.title.split(hero.highlight);
  return (
    <h1>
      {before}
      <span className="gradient-text">{hero.highlight}</span>
      {after}
    </h1>
  );
}

// Visual tipo dashboard: flujo de automatización + tarjetas flotantes.
function HeroVisual() {
  const flow = [
    { icon: "message", label: "Lead por WhatsApp", sub: "Entrada" },
    { icon: "sparkles", label: "IA clasifica", sub: "Caliente · 92" },
    { icon: "database", label: "Se guarda en CRM", sub: "Sincronizado" },
    { icon: "calendar", label: "Reunión agendada", sub: "Mañana 10:00" },
  ];
  const bars = [38, 52, 44, 68, 60, 82, 94];

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="dash">
        <div className="dash__bar">
          <span /><span /><span />
          <em>Flujo · Captación y agendado</em>
        </div>

        <div className="dash__body">
          <ol className="flow">
            {flow.map((n, i) => (
              <li key={n.label} className="flow__node" style={{ "--i": i }}>
                <span className="flow__icon"><Icon name={n.icon} size={18} /></span>
                <span className="flow__text">
                  <strong>{n.label}</strong>
                  <small>{n.sub}</small>
                </span>
                <span className="flow__ok"><Icon name="check" size={14} /></span>
              </li>
            ))}
          </ol>

          <div className="dash__chart">
            <div className="dash__chart-head">
              <span>Leads atendidos</span>
              <b>+40%</b>
            </div>
            <div className="bars">
              {bars.map((h, i) => (
                <span key={i} style={{ "--h": `${h}%`, "--i": i }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="float float--a">
        <span className="dot dot--green" />
        <div><strong>Respuesta en 38 s</strong><small>Lead atendido a las 23:14</small></div>
      </div>
      <div className="float float--b">
        <Icon name="clock" size={18} />
        <div><strong>15 h/semana</strong><small>de tareas eliminadas</small></div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <Container className="hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">{hero.eyebrow}</span>
          <HeroTitle />
          <p className="hero__subtitle">{hero.subtitle}</p>

          <div className="hero__actions">
            <Button href="#reserva" size="lg">
              {hero.ctaPrimary} <Icon name="arrow" size={18} />
            </Button>
            <Button href="#como-funciona" variant="ghost" size="lg">
              {hero.ctaSecondary}
            </Button>
          </div>

          <ul className="hero__assurances">
            {hero.assurances.map((a) => (
              <li key={a}>
                <Icon name="check" size={16} /> {a}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
