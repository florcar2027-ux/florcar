import type { Metadata } from "next";
import Link from "next/link";
import { ActionBand, Breadcrumb } from "../../site-components";

export const metadata: Metadata = {
  title: "Fletes",
  description:
    "Solicita información sobre fletes de Florcar para particulares y empresas.",
};

export default function FletesPage() {
  return (
    <main id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <Breadcrumb current="Fletes" />
          <p className="eyebrow">Servicio Florcar</p>
          <h1>
            Fletes para tu <span>traslado.</span>
          </h1>
          <p className="page-intro-description">
            Coordinación de fletes para particulares y empresas, según los
            detalles de cada solicitud.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Link className="category-back" href="/servicios">
            <span aria-hidden="true">‹</span> Volver a categorías
          </Link>
          <div className="detail-layout">
            <div className="section-heading">
              <p className="eyebrow">Hablemos de lo que necesitas</p>
              <h2>
                Un servicio coordinado <span>contigo.</span>
              </h2>
            </div>
            <div className="section-copy">
              <p className="lead">
                Comparte qué necesitas trasladar, desde dónde y hacia dónde. Con
                esa información podremos revisar el requerimiento y preparar una
                respuesta.
              </p>
              <p>
                El alcance, disponibilidad y cobertura del flete se confirman
                directamente con Florcar antes de coordinar el servicio.
              </p>
              <Link className="text-link" href="/cotizar">
                Solicitar cotización <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ActionBand
        description="Incluye el origen, destino y fecha estimada para solicitar información."
        title="Prepara tu solicitud."
      />
    </main>
  );
}
