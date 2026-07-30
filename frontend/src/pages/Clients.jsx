import { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import LogoGrid from '../components/ui/LogoGrid';
import { getPartners } from '../services/partnersService';
import { PARTNER_LOGOS } from '../utils/constants';

export default function Clients() {
  const [logos, setLogos] = useState(PARTNER_LOGOS);

  useEffect(() => {
    getPartners('client')
      .then((data) => data.length && setLogos(data.map((p) => ({ name: p.name, logoUrl: p.logo_url, websiteUrl: p.website_url }))))
      .catch(() => {});
  }, []);

  return (
    <Container style={{ padding: '4rem 1.5rem' }}>
      <SectionHeading eyebrow="Clients" title="Trusted by Industry" highlight="Leaders" />
      <LogoGrid logos={logos} grayscale={false} />
    </Container>
  );
}
