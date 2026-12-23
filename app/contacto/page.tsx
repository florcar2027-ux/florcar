import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, Breadcrumb, ContactValue } from "../site-components";
import { florcarContact } from "../site-config";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a Florcar para consultar por transporte de carga y fletes. Revisa los canales oficiales disponibles.",
};

export default function ContactoPage() {
  const phone = florcarContact.phone.trim();
  const whatsapp = florcarContact.whatsapp.replace(/\D/g, "");
  const email = florcarContact.email.trim();

  return (
    <main id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <Breadcrumb current="Contacto" />
          <p className="eyebrow">Hablemos</p>
          <h1>
            Contacto <span>Florcar.</span>
          </h1>
          <p className="page-intro-description">
            Escríbenos para consultar por transporte de carga y fletes. Los
            canales disponibles se muestran en esta página.
          </p>
        </div>
      </section>
      <section className="section contact-page-section">
        <div className="wrap">
          <div className="contact-grid">
            <article className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">↗</span>
              <h2>Teléfono</h2>
              <p><ContactValue value={phone} fallback="Pendiente de completar" /></p>
              {phone ? (
                <a className="text-link" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                  Llamar a Florcar <ArrowIcon />
                </a>
              ) : <span className="pending-value">Número oficial pendiente</span>}
            </article>
            <article className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">⌁</span>
              <h2>WhatsApp</h2>
              <p>
                <ContactValue
                  value={florcarContact.whatsapp}
                  fallback="Pendiente de completar"
                />
              </p>
              {whatsapp ? (
                <a
                  className="text-link"
                  href={`https://wa.me/${whatsapp}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  Abrir WhatsApp <ArrowIcon />
                </a>
              ) : <span className="pending-value">Número oficial pendiente</span>}
            </article>
            <article className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">✉</span>
              <h2>Correo electrónico</h2>
              <p><ContactValue value={email} fallback="Pendiente de completar" /></p>
              {email ? (
                <a className="text-link" href={`mailto:${email}`}>
                  Enviar correo <ArrowIcon />
                </a>
              ) : <span className="pending-value">Correo oficial pendiente</span>}
            </article>
            <article className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">◎</span>
              <h2>Atención y cobertura</h2>
              <p>
                <ContactValue
                  value={florcarContact.coverage}
                  fallback="Zonas por confirmar"
                />
              </p>
              <span className="pending-value">
                {florcarContact.hours || "Horario por confirmar"}
              </span>
            </article>
          </div>
          <p className="address-note">
            Dirección:{" "}
            <ContactValue
              value={florcarContact.address}
              fallback="no proporcionada"
            />
          </p>
          <aside className="publish-checklist">
            Antes de publicar, completar únicamente los datos oficiales de
            contacto, horario y cobertura de Florcar.
          </aside>
          <Link className="button button-navy" href="/cotizar">
            Ir al formulario de cotización <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
