import { SITE, whatsappLink } from "../data.js";
import { WhatsAppIcon, PhoneIcon, MailIcon, FacebookIcon, InstagramIcon } from "./Icons.jsx";

export default function ContactOptions({ message }) {
  const items = [
    { label: "WhatsApp", href: whatsappLink(message), Icon: WhatsAppIcon, cls: "whatsapp", external: true },
    { label: "Call", href: `tel:${SITE.phone.replace(/\s/g, "")}`, Icon: PhoneIcon },
    { label: "Email", href: `mailto:${SITE.email}`, Icon: MailIcon },
    { label: "Facebook", href: SITE.facebook, Icon: FacebookIcon, external: true },
    { label: "Instagram", href: SITE.instagram, Icon: InstagramIcon, external: true },
  ];

  return (
    <div className="contact-options">
      {items.map(({ label, href, Icon, cls = "", external }) => (
        <a
          key={label}
          className={`opt ${cls}`}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Icon width={28} height={28} />
        </a>
      ))}
    </div>
  );
}
