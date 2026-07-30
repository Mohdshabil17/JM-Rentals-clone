import Container from '../common/Container';
import './Footer.css';

const socials = [
  { label: 'Facebook', href: 'https://facebook.com', icon: 'f' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'ig' },
  { label: 'Pinterest', href: 'https://pinterest.com', icon: 'p' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__top">
          <h1 className="footer__headline">Let's Talk</h1>
          <ul className="footer__socials" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <h3>Contact Us</h3>
            <p>Call: +966 50 890 0399</p>
            <p>Mail: info@jmrentals.com</p>
            <p>Address: P.O.30810, Al Jubail, Kingdom of Saudi Arabia</p>
          </div>
          <div className="footer__col">
            <h3>Working Hours</h3>
            <p>Mon–Fri 8am–6pm</p>
            <p>Sat–Sun 10am–1pm</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>Copyright © {new Date().getFullYear()} JM Rentals. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
