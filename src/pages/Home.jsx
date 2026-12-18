import { Link } from "react-router-dom";
import { services, steps, testimonials } from "../data.js";
import ContactOptions from "../components/ContactOptions.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner hero-split">
          <div className="hero-main">
          <p className="eyebrow">For people already in the UK</p>
          <h1>Visa ending soon? Make your PhD the next step.</h1>
          <p className="lead">
            We help graduates and researchers in the UK secure a PhD place, funding and the right visa route,
            before their current leave runs out.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="btn primary">Check my options</a>
            <a href="#services" className="btn ghost">See our services</a>
          </div>
          <ul className="stats">
            <li><strong>Free</strong><span>Profile & timeline review</span></li>
            <li><strong>UK-based</strong><span>Advisers who know the system</span></li>
            <li><strong>Fast</strong><span>Urgent cases prioritised</span></li>
          </ul>
          </div>
          <aside className="hero-services" aria-label="Our services">
            <h3>Our services</h3>
            {services.map((sv) => (
              <Link key={sv.slug} to={`/services/${sv.slug}`} className="svc-btn">
                <span>{sv.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container narrow center">
          <h2>Running out of time? Start with a plan.</h2>
          <p className="section-sub">
            Most visa problems are avoidable when you act early. Share your expiry date and we will tell you
            what is realistic: which start dates, which routes, and what to do first.
          </p>
        </div>
      </section>

      <section id="services" className="section alt">
        <div className="container">
          <h2 className="center">Our services</h2>
          <div className="grid">
            {services.map((s) => (
              <Link to={`/services/${s.slug}`} className="card country" key={s.slug}>
                <div className="flag">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">How it works</h2>
          <div className="grid">
            {steps.map((s, i) => (
              <article className="card" key={s.title}>
                <div className="num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">What clients say</h2>
          <div className="grid">
            {testimonials.map((t) => (
              <blockquote className="card quote" key={t.quote}>
                <p>“{t.quote}”</p>
                <footer><strong>{t.name}</strong></footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container narrow">
          <h2 className="center">Get a free visa-timeline review</h2>
          <p className="section-sub center">Message us with your visa type and expiry date. We will reply as soon as we can.</p>
          <ContactOptions />
        </div>
      </section>
    </>
  );
}
