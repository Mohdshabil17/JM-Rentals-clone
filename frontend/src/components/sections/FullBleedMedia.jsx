import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './FullBleedMedia.css';

/**
 * Full-width image/video band used as a rhythm break between sections.
 * Applies a subtle parallax on desktop only; disabled under
 * prefers-reduced-motion via the CSS media query on the wrapper transform.
 */
export default function FullBleedMedia({ image, videoSrc, caption, height = '60vh' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={ref} className="full-bleed" style={{ height }}>
      {videoSrc ? (
        <video className="full-bleed__media" src={videoSrc} autoPlay muted loop playsInline />
      ) : (
        <motion.img
          className="full-bleed__media full-bleed__media--parallax"
          src={image}
          alt=""
          style={{ y }}
          loading="lazy"
        />
      )}
      <div className="full-bleed__overlay" />
      {caption && (
        <div className="full-bleed__caption">
          <p>{caption}</p>
        </div>
      )}
    </section>
  );
}
