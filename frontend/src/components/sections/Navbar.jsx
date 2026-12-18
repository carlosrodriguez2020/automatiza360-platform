import { useEffect, useState } from "react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { brand, nav } from "../../data/content";
import "./navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <Container className="navbar__inner">
        <a href="#top" className="navbar__logo">
          <span className="navbar__mark" aria-hidden="true" />
          {brand.name}
        </a>
        <nav className="navbar__links" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <Button href="#reserva" size="md">
          Reserva una llamada
        </Button>
      </Container>
    </header>
  );
}
