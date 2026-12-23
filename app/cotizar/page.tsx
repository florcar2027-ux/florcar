import type { Metadata } from "next";
import QuoteForm from "../quote-form";
import { Breadcrumb } from "../site-components";

export const metadata: Metadata = {
  title: "Solicitar cotización",
  description:
    "Prepara una solicitud de cotización para transporte de carga o fletes con Florcar.",
};

export default function CotizarPage() {
  return (
    <main id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <Breadcrumb current="Cotizar" />
          <p className="eyebrow">Cotización Florcar</p>
          <h1>
            Cuéntanos sobre tu <span>traslado.</span>
          </h1>
          <p className="page-intro-description">
            Completa los datos para preparar una solicitud de transporte de
            carga o flete.
          </p>
        </div>
      </section>
      <section className="section quote-page-section">
        <div className="wrap quote-page-grid">
          <div className="quote-page-intro">
            <p className="eyebrow">Prepara tu solicitud</p>
            <h2>Unos datos clave nos ayudan a entender tu traslado.</h2>
            <p className="quote-guide-copy">
              Completa la información que tengas disponible. Así podremos
              conocer mejor lo que necesitas cotizar.
            </p>
            <ul>
              <li>El servicio que necesitas.</li>
              <li>El origen y el destino del traslado.</li>
              <li>La fecha y los detalles de la carga.</li>
            </ul>
            <div className="quote-email-note">
              <span aria-hidden="true" className="quote-email-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M3 6.5h18v11H3z" />
                  <path d="m3.5 7 8.5 6.5L20.5 7" />
                </svg>
              </span>
              <p>
                Tu solicitud se enviará directamente al correo de Florcar. Te
                responderemos usando los datos de contacto que compartas.
              </p>
            </div>
          </div>
          <div className="quote-panel">
            <div className="form-title">
              <div>
                <span className="form-eyebrow">Formulario de cotización</span>
                <h2>Cuéntanos qué necesitas</h2>
              </div>
              <span className="form-required">* Obligatorio</span>
            </div>
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
