import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import LogoGrid from '../ui/LogoGrid';
import './VisionStrip.css';

export default function VisionStrip({ title, highlight, logos = [] }) {
  return (
    <section className="vision-strip">
      <Container>
        <SectionHeading align="center" title={title} highlight={highlight} />
        <LogoGrid logos={logos} variant="centered" />
      </Container>
    </section>
  );
}
