import { Link, useParams } from "react-router-dom";
import { services } from "../data.js";
import ContactOptions from "../components/ContactOptions.jsx";

export default function Service() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);

  if (!s) {
    return (
      <section className="section"><div className="container center">
        <h2>Service not found</h2>
        <Link to="/" className="btn primary">Back home</Link>
      </div></section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="flag big">{s.icon}</div>
          <h1>{s.title}</h1>
          <p className="lead">{s.blurb}</p>
        </div>
      </section>
      <section className="section">
        <div className="container about">
          <div>
            <h2>What we help with</h2>
            <ul className="checks">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="muted">Visa rules and eligibility depend on your situation and change often. Speak to us early so we can check what applies to you.</p>
          </div>
          <div>
            <h3 style={{ marginBottom: 12 }}>Ask about {s.title}</h3>
            <ContactOptions message={`Hello, I would like help with: ${s.title}`} />
          </div>
        </div>
      </section>
    </>
  );
}
