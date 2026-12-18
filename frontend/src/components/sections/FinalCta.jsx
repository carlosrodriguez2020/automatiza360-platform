import { useState } from "react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import { finalCta } from "../../data/content";
import { validateLead } from "../../utils/validateLead";
import { submitLead } from "../../api/leads";

const EMPTY = { name: "", email: "", message: "", subscribed: false };

export default function FinalCta() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateLead(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      await submitLead(values);
      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section cta" id="reserva">
      <Container>
        <Reveal className="cta__panel">
          <div className="cta__copy">
            <h2>{finalCta.title}</h2>
            <p>{finalCta.subtitle}</p>
            <ul>
              {finalCta.bullets.map((b) => (
                <li key={b}><Icon name="check" size={18} /> {b}</li>
              ))}
            </ul>
          </div>

          {status === "success" ? (
            <div className="form form--done" role="status">
              <span className="icon-box"><Icon name="check" /></span>
              <h3>¡Solicitud recibida!</h3>
              <p>Te escribiremos en menos de 24 horas para coordinar tu llamada.</p>
              <Button variant="ghost" onClick={() => setStatus("idle")}>Enviar otra solicitud</Button>
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit} noValidate>
              <label>
                Nombre
                <input name="name" value={values.name} onChange={handleChange} autoComplete="name" aria-invalid={!!errors.name} placeholder="Tu nombre" />
                {errors.name && <span className="form__error" role="alert">{errors.name}</span>}
              </label>
              <label>
                Email
                <input name="email" type="email" value={values.email} onChange={handleChange} autoComplete="email" aria-invalid={!!errors.email} placeholder="tu@empresa.com" />
                {errors.email && <span className="form__error" role="alert">{errors.email}</span>}
              </label>
              <label>
                ¿Qué te gustaría automatizar? <small>(opcional)</small>
                <textarea name="message" rows="3" value={values.message} onChange={handleChange} aria-invalid={!!errors.message} placeholder="Cuéntanos brevemente tu caso" />
                {errors.message && <span className="form__error" role="alert">{errors.message}</span>}
              </label>
              <label className="form__check">
                <input type="checkbox" name="subscribed" checked={values.subscribed} onChange={handleChange} />
                Quiero recibir novedades y consejos de automatización
              </label>

              <Button type="submit" size="lg" disabled={status === "sending"}>
                {status === "sending" ? "Enviando…" : finalCta.button}
              </Button>

              {status === "error" && (
                <p className="form__error form__error--box" role="alert">
                  No pudimos enviar tu solicitud. Inténtalo de nuevo en unos minutos.
                </p>
              )}
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
