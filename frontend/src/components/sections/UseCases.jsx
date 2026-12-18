import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FeatureCards from "../ui/FeatureCards";
import { useCases } from "../../data/content";

export default function UseCases() {
  return (
    <section className="section" id="casos">
      <Container>
        <SectionTitle eyebrow={useCases.eyebrow} title={useCases.title} />
        <FeatureCards items={useCases.items} layout="grid--cases" />
      </Container>
    </section>
  );
}
