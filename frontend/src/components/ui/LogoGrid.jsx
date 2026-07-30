import { motion } from 'framer-motion';
import './LogoGrid.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

/**
 * logos: [{ name, logoUrl, websiteUrl }]
 * variant: 'default' | 'centered'
 */
export default function LogoGrid({ logos = [], grayscale = true, variant = 'default' }) {
  if (!logos.length) return null;

  return (
    <motion.ul
      className={`logo-grid logo-grid--${variant} ${grayscale ? 'logo-grid--grayscale' : ''}`}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {logos.map((logo) => (
        <motion.li key={logo.name} variants={item} className="logo-grid__item">
          {logo.websiteUrl ? (
            <a href={logo.websiteUrl} target="_blank" rel="noreferrer">
              <img src={logo.logoUrl} alt={logo.name} loading="lazy" />
            </a>
          ) : (
            <img src={logo.logoUrl} alt={logo.name} loading="lazy" />
          )}
        </motion.li>
      ))}
    </motion.ul>
  );
}
