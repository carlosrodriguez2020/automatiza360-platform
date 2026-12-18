import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FeatureCards from "../ui/FeatureCards";
import { problems } from "../../data/content";

export default function Problems() {
  return (
    <section className="section" id="problemas">
      <Container>
        <SectionTitle eyebrow={problems.eyebrow} title={problems.title} />
        <FeatureCards items={problems.items} />
      </Container>
    </section>
  );
}
