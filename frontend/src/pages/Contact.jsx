import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ContactForm from '../components/forms/ContactForm';

export default function Contact() {
  return (
    <Container style={{ padding: '4rem 1.5rem' }}>
      <SectionHeading eyebrow="Contact" title="Let's Talk About Your" highlight="Next Project" />
      <ContactForm />
    </Container>
  );
}
