import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FeatureCards from "../ui/FeatureCards";
import { benefits } from "../../data/content";

export default function Benefits() {
  return (
    <section className="section section--alt" id="beneficios">
      <Container>
        <SectionTitle eyebrow={benefits.eyebrow} title={benefits.title} subtitle={benefits.subtitle} />
        <FeatureCards items={benefits.items} />
      </Container>
    </section>
  );
}
