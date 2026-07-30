import { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/ui/Card';
import { getServices } from '../services/servicesService';

const FALLBACK_SERVICES = [
  { id: 1, slug: 'heavy-equipment-rental', title: 'Heavy Equipment Rental', short_description: 'Cranes, loaders, forklifts, and specialized machinery for industrial projects.' },
  { id: 2, slug: 'manpower-supply', title: 'Manpower Supply', short_description: 'Skilled and certified operators, technicians, and site labor.' },
  { id: 3, slug: 'transportation-logistics', title: 'Transportation & Logistics', short_description: 'Heavy haulage, flatbeds, and project logistics coordination.' },
];

export default function Services() {
  const [services, setServices] = useState(FALLBACK_SERVICES);

  useEffect(() => {
    getServices()
      .then((data) => data.length && setServices(data))
      .catch(() => {});
  }, []);

  return (
    <Container style={{ padding: '4rem 1.5rem' }}>
      <SectionHeading eyebrow="What We Offer" title="Our" highlight="Services" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {services.map((s) => (
          <Card
            key={s.id}
            image={s.cover_image_url}
            title={s.title}
            description={s.short_description}
            link={`/services/${s.slug}`}
          />
        ))}
      </div>
    </Container>
  );
}
