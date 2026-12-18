import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <section className="page-hero"><div className="container"><h1>About us</h1></div></section>
      <section className="section">
        <div className="container about">
          <div>
            <h2>Based in the UK, for people in the UK</h2>
            <p>Many talented graduates and researchers reach the end of their visa with no clear next step. We exist to change that.</p>
            <p>We combine academic guidance (finding supervisors, writing proposals, securing funding) with practical visa planning, so your PhD plans and your immigration timeline work together.</p>
            <Link to="/contact" className="btn primary" style={{ marginTop: 20 }}>Talk to an adviser</Link>
          </div>
          <ul className="values">
            <li><strong>Timeline first</strong> We start from your expiry date and work backwards.</li>
            <li><strong>Honest options</strong> If a route will not work, we say so early.</li>
            <li><strong>Regulated advice</strong> Immigration advice is given only by suitably regulated advisers.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
