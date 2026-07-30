import { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/ui/Card';
import { getProjects } from '../services/projectsService';

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then(setProjects).catch(() => {});
  }, []);

  return (
    <Container style={{ padding: '4rem 1.5rem' }}>
      <SectionHeading eyebrow="Our Work" title="Featured" highlight="Projects" />
      {projects.length === 0 ? (
        <p>Project case studies coming soon.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {projects.map((p) => (
            <Card key={p.id} image={p.cover_image_url} title={p.title} description={p.summary} link={`/projects/${p.slug}`} />
          ))}
        </div>
      )}
    </Container>
  );
}
