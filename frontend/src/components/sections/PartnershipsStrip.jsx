import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import LogoGrid from '../ui/LogoGrid';
import './PartnershipsStrip.css';

export default function PartnershipsStrip({ logos = [] }) {
  return (
    <section className="partnerships">
      <Container style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2.5rem', alignItems: 'center' }}>
        <SectionHeading eyebrow="Partnerships" title="Drive Stronger" highlight="Results" />
        <LogoGrid logos={logos} />
      </Container>
    </section>
  );
}
