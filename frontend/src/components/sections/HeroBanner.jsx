import { motion } from 'framer-motion';
import Button from '../common/Button';
import Container from '../common/Container';
import './HeroBanner.css';

export default function HeroBanner({
  backgroundImage,
  eyebrow,
  title,
  highlight,
  ctaLabel = 'Discover More',
  ctaTo = '/services',
}) {
  return (
    <section
      className="hero"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      <div className="hero__overlay" />
      <Container>
        <motion.div
          className="hero__content"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
          }}
        >
          {eyebrow && (
            <motion.span
              className="hero__eyebrow"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            >
              {eyebrow}
            </motion.span>
          )}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
          >
            {title} {highlight && <b>{highlight}</b>}
          </motion.h1>
          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>
            <Button to={ctaTo} variant="primary">{ctaLabel}</Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
