import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Button.css';

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  type = 'button',
  icon = true,
}) {
  const className = `btn btn--${variant}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="btn__arrow" aria-hidden="true">→</span>}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} style={{ display: 'inline-block' }}>
        <Link to={to} className={className}>{content}</Link>
      </motion.div>
    );
  }
  if (href) {
    return (
      <motion.div {...motionProps} style={{ display: 'inline-block' }}>
        <a href={href} className={className}>{content}</a>
      </motion.div>
    );
  }
  return (
    <motion.button {...motionProps} type={type} className={className} onClick={onClick}>
      {content}
    </motion.button>
  );
}
