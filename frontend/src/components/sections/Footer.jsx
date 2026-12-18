import Container from "../ui/Container";
import { brand, footer } from "../../data/content";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#top" className="navbar__logo">
              <span className="navbar__mark" aria-hidden="true" />
              {brand.name}
            </a>
            <p>{footer.tagline}</p>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}><a href="#top">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          © {YEAR} {brand.name}. Todos los derechos reservados.
        </div>
      </Container>
    </footer>
  );
}
