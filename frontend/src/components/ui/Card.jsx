import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Card.css';

export default function Card({ image, title, description, link }) {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      {image && <img className="card__image" src={image} alt="" loading="lazy" />}
      <div className="card__body">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        {link && (
          <Link to={link} className="card__link">
            Learn more <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </motion.div>
  );
}
