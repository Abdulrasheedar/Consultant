import { SITE } from "../data.js";
import ContactOptions from "../components/ContactOptions.jsx";

export default function Contact() {
  return (
    <>
      <section className="page-hero"><div className="container"><h1>Contact us</h1></div></section>
      <section className="section">
        <div className="container about">
          <div>
            <h2>Get in touch</h2>
            <p>Send us your visa expiry date and plans. Urgent cases are prioritised.</p>
            <p><strong>Email:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p><strong>Phone:</strong> <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></p>
          </div>
          <ContactOptions />
        </div>
      </section>
    </>
  );
}
