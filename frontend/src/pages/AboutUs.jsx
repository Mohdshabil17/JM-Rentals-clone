import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import SplitSection from '../components/sections/SplitSection';
import { PLACEHOLDER } from '../utils/constants';

export default function AboutUs() {
  return (
    <div style={{ paddingTop: '3rem' }}>
      <Container>
        <SectionHeading eyebrow="About Us" title="Built on Reliability," highlight="Driven by Excellence" />
      </Container>
      <SplitSection
        title="Our Story"
        body="Founded to serve the Kingdom's growing industrial and infrastructure sectors, JM Rentals has grown into a trusted partner for heavy equipment, manpower, and transportation services across oil & gas, construction, and mega-projects."
        stats={[{ label: 'Founded on Safety' }, { label: 'Regional Reach' }]}
        image={PLACEHOLDER.about}
      />
    </div>
  );
}
