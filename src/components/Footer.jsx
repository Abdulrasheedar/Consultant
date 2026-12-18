import { Link } from "react-router-dom";
import { SITE, services, whatsappLink } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>{SITE.name}</h4>
          <p>Helping people in the UK plan their PhD and next visa step with confidence.</p>
        </div>
        <div>
          <h4>Quick links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Services</h4>
          {services.slice(0, 4).map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`}>{s.title}</Link>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
      <p className="copy">
        {SITE.oisc}. Information on this site is general guidance, not legal advice, and immigration rules change often.
      </p>
      <p className="copy">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
    </footer>
  );
}
