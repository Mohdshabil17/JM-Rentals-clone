import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import './TabbedFeature.css';

// tabs: [{ label, content }]
export default function TabbedFeature({ eyebrow, title, highlight, tabs = [] }) {
  const [active, setActive] = useState(0);

  return (
    <section className="tabbed-feature">
      <Container>
        <div className="tabbed-feature__header">
          <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} />
          <div className="tabbed-feature__tabs" role="tablist">
            {tabs.map((tab, i) => (
              <button
                key={tab.label}
                role="tab"
                aria-selected={active === i}
                className={`tabbed-feature__tab ${active === i ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="tabbed-feature__underline" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="tabbed-feature__panel"
          >
            {tabs[active]?.content}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
