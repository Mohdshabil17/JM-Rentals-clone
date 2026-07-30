import { motion } from 'framer-motion';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import StatList from '../ui/StatList';
import Button from '../common/Button';
import './SplitSection.css';

/**
 * Reusable alternating image/text section — powers both the
 * "About/Intro" and "Sustainability" blocks from the design.
 * Pass `reverse` to flip image left/right.
 */
export default function SplitSection({
  eyebrow,
  title,
  highlight,
  body,
  stats = [],
  ctaLabel,
  ctaTo,
  image,
  reverse = false,
}) {
  return (
    <section className="split-section">
      <Container>
        <div className={`split-section__grid ${reverse ? 'split-section__grid--reverse' : ''}`}>
          <div className="split-section__text">
            <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} />
            {body && <p className="split-section__body">{body}</p>}
            {stats.length > 0 && <StatList items={stats} />}
            {ctaLabel && ctaTo && (
              <Button to={ctaTo} variant="secondary">{ctaLabel}</Button>
            )}
          </div>
          <motion.div
            className="split-section__media"
            initial={{ opacity: 0, x: reverse ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {image && <img src={image} alt="" loading="lazy" />}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
