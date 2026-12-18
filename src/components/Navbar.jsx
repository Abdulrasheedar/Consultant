import { useState } from "react";
import { Link } from "react-router-dom";
import { SITE, services } from "../data.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
        </div>
      </div>
      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="logo" onClick={close}>{SITE.short}<span>.</span></Link>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
          <nav className={open ? "open" : ""}>
            <Link to="/" onClick={close}>Home</Link>
            <div className="dropdown">
              <span className="dd-label">Services ▾</span>
              <div className="dd-menu">
                {services.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} onClick={close}>{s.icon} {s.title}</Link>
                ))}
              </div>
            </div>
            <Link to="/about" onClick={close}>About Us</Link>
            <Link to="/contact" onClick={close}>Contact Us</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
