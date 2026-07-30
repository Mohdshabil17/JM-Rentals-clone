import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';

export default function CompanyProfile() {
  return (
    <Container style={{ padding: '4rem 1.5rem', maxWidth: 780 }}>
      <SectionHeading eyebrow="Company Profile" title="Who We" highlight="Are" />
      <p>
        JM Rentals provides heavy equipment, manpower, and transportation services across Saudi
        Arabia's construction, industrial, and infrastructure sectors, supporting clients from
        mobilization through project close-out.
      </p>
    </Container>
  );
}
