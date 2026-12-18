import { whatsappLink } from "../data.js";
import { WhatsAppIcon } from "./Icons.jsx";

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <WhatsAppIcon width={30} height={30} />
    </a>
  );
}
