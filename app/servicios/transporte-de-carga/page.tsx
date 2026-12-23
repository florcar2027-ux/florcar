import type { Metadata } from "next";
import Link from "next/link";
import { ActionBand, Breadcrumb } from "../../site-components";
import VehicleShowcase from "../../vehicle-showcase";

export const metadata: Metadata = {
  title: "Transporte de carga",
  description:
    "Consulta por transporte de carga con Florcar. Comparte los datos de tu traslado para solicitar información y cotización.",
};

export default function TransporteDeCargaPage() {
  return (
    <main id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <Breadcrumb current="Transporte de carga" />
          <p className="eyebrow">Servicio Florcar</p>
          <h1>
            Transporte de <span>carga.</span>
          </h1>
          <p className="page-intro-description">
            Coordinamos solicitudes de traslado de carga según los
            requerimientos que nos comparta cada cliente.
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
              <p className="eyebrow">Una solución coordinada</p>
              <h2>
                Cuéntanos qué necesitas <span>mover.</span>
              </h2>
            </div>
            <div className="section-copy">
              <p className="lead">
                Para revisar tu solicitud, indícanos qué tipo de carga necesitas
                trasladar, su ubicación de origen y destino, la fecha estimada y
                cualquier detalle relevante.
              </p>
              <p>
                La disponibilidad, cobertura y condiciones específicas se
                confirmarán al evaluar cada solicitud. No se publican capacidades
                técnicas ni zonas que Florcar no haya confirmado.
              </p>
              <Link className="text-link" href="/cotizar">
                Completar solicitud de cotización <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VehicleShowcase />

      <ActionBand
        description="Cuéntanos los datos principales para que Florcar pueda revisar tu solicitud."
        title="Hablemos de tu carga."
      />
    </main>
  );
}
