import Image from "next/image";
import Link from "next/link";
import { florcarContact, florcarServices } from "./site-config";

function ContactLine({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const text = value || `${label} pendiente de completar`;
  return href ? (
    <a href={href}>{text}</a>
  ) : (
    <span className={value ? "" : "pending-value"}>{text}</span>
  );
}

export default function SiteFooter() {
  const phone = florcarContact.phone.trim();
  const email = florcarContact.email.trim();

  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link aria-label="Florcar, inicio" href="/">
            <Image
              alt="Transporte Florcar SpA"
              className="footer-logo"
              height={141}
              src="/florcar-logo.jpeg"
              width={318}
            />
          </Link>
          <p>
            Transporte de carga y fletes para particulares y empresas.
            Coordinamos cada solicitud según sus requerimientos.
          </p>
        </div>
        <div className="footer-column">
          <h2>Navegación</h2>
          <Link href="/">Inicio</Link>
          <Link href="/empresa">Empresa</Link>
          <Link href="/servicios">Servicios</Link>
          <Link href="/contacto">Contacto</Link>
          <Link href="/privacidad">Aviso de privacidad</Link>
        </div>
        <div className="footer-column">
          <h2>Servicios</h2>
          {florcarServices.map((service) => (
            <Link href={service.href} key={service.slug}>{service.title}</Link>
          ))}
          <Link href="/cotizar">Solicitar cotización</Link>
        </div>
        <div className="footer-column footer-contact">
          <h2>Contacto</h2>
          <ContactLine
            href={phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined}
            label="Teléfono"
            value={phone}
          />
          <ContactLine
            href={email ? `mailto:${email}` : undefined}
            label="Correo"
            value={email}
          />
          <span>{florcarContact.coverage || "Cobertura por confirmar"}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <span>© Florcar. Todos los derechos reservados.</span>
          <span>Transporte de carga y fletes</span>
        </div>
      </div>
    </footer>
  );
}
