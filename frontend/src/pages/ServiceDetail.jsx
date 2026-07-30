import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Container from '../components/common/Container';
import { getServiceBySlug } from '../services/servicesService';

export default function ServiceDetail() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getServiceBySlug(slug)
      .then(setService)
      .catch(() => setError(true));
  }, [slug]);

  if (error) {
    return (
      <Container style={{ padding: '4rem 1.5rem' }}>
        <p>Service not found. <Link to="/services">Back to Services</Link></p>
      </Container>
    );
  }

  if (!service) return <Container style={{ padding: '4rem 1.5rem' }}>Loading…</Container>;

  return (
    <Container style={{ padding: '4rem 1.5rem', maxWidth: 780 }}>
      <h1>{service.title}</h1>
      <p>{service.description || service.short_description}</p>
    </Container>
  );
}
