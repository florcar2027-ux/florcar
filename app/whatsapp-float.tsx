import { florcarContact } from "./site-config";

const whatsappMessage =
  "Hola, vi su página web y me gustaría cotizar un servicio.";

export default function WhatsAppFloat() {
  const phone = florcarContact.whatsapp.replace(/\D/g, "");

  if (!phone) return null;

  return (
    <a
      aria-label="Cotizar un servicio por WhatsApp"
      className="whatsapp-float"
      href={`https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`}
      rel="noopener noreferrer"
      target="_blank"
      title="Cotizar por WhatsApp"
    >
      <svg aria-hidden="true" viewBox="0 0 32 32">
        <path d="M16 3.5a12.2 12.2 0 0 0-10.6 18.2L3.8 28l6.5-1.7A12.3 12.3 0 1 0 16 3.5Z" />
        <path d="M11.2 8.2c-.5 0-1.3.4-1.8 1.3-.5.9-.8 2.1-.6 3.1.1 1.1 1.1 3.8 3.5 6.1 2.6 2.6 5.2 3.4 6.3 3.5 1 .1 2.2-.2 3-.8.8-.6 1.2-1.5 1.2-2 0-.3-.2-.5-.5-.6l-2.4-1.1c-.3-.1-.6-.1-.8.2L18 19.2c-.2.2-.4.3-.7.2-1.5-.6-3.7-2.5-4.4-4.2-.1-.3 0-.5.2-.7l1.1-1.1c.2-.2.2-.5.1-.8L12 8.7c-.1-.3-.4-.5-.8-.5Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
