import { Link } from 'react-router-dom';
import Container from '../components/common/Container';

export default function NotFound() {
  return (
    <Container style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" style={{ color: 'var(--color-primary-red)', fontWeight: 600 }}>Back to Home</Link>
    </Container>
  );
}
