import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Button from '../common/Button';
import Container from '../common/Container';
import './Navbar.css';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Heavy Equipment Rental', to: '/services' },
      { label: 'Manpower Supply', to: '/services' },
      { label: 'Transportation & Logistics', to: '/services' },
    ],
  },
  { label: 'Company Profile', to: '/company-profile' },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <Container style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 76 }}>
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-main">JM</span>
          <span className="navbar__logo-sub">RENTALS</span>
        </Link>

        <nav className="navbar__links" aria-label="Primary">
          {navLinks.map((link) =>
            link.children ? (
              <div className="navbar__dropdown" key={link.label}>
                <NavLink to={link.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {link.label} <span aria-hidden="true">▾</span>
                </NavLink>
                <ul className="navbar__dropdown-menu">
                  {link.children.map((child) => (
                    <li key={child.label}>
                      <Link to={child.to}>{child.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <NavLink key={link.label} to={link.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="navbar__cta">
          <Button to="/contact" variant="primary">Get Free Quote</Button>
        </div>

        <button
          className="navbar__burger"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((link) => (
              <div key={link.label} className="navbar__mobile-group">
                <Link to={link.to} onClick={() => setMobileOpen(false)}>{link.label}</Link>
                {link.children && (
                  <div className="navbar__mobile-children">
                    {link.children.map((child) => (
                      <Link key={child.label} to={child.to} onClick={() => setMobileOpen(false)}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Button to="/contact" variant="primary">Get Free Quote</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
