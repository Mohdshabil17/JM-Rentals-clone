import { motion } from 'framer-motion';
import './SectionHeading.css';

/**
 * Renders the "regular + bold word" heading pattern seen throughout the design,
 * e.g. "Partnerships <b>Drive Stronger Results</b>".
 * Pass `title` as plain text and `highlight` as the word(s) to bold.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  align = 'left',
  light = false,
}) {
  return (
    <motion.div
      className={`section-heading section-heading--${align}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <span className={`section-heading__eyebrow ${light ? 'section-heading__eyebrow--light' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={light ? 'section-heading__title--light' : ''}>
        {title}{title && highlight ? ' ' : ''}
        {highlight && <b>{highlight}</b>}
      </h2>
    </motion.div>
  );
}
