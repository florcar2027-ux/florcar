import type { Metadata } from "next";
import { Breadcrumb } from "../site-components";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Información sobre el uso del formulario de cotización de Florcar.",
};

export default function PrivacidadPage() {
  return (
    <main id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <Breadcrumb current="Aviso de privacidad" />
          <p className="eyebrow">Información</p>
          <h1>
            Aviso de <span>privacidad.</span>
          </h1>
          <p className="page-intro-description">
            Información sobre el formulario de solicitud de cotización.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap privacy-copy">
          <h2>Uso del formulario</h2>
          <p>
            El formulario de este sitio prepara un borrador de correo en el
            dispositivo del usuario. Los datos no se envían automáticamente
            desde el sitio; solo se comparten si el usuario envía el mensaje
            desde su aplicación de correo.
          </p>
          <p>
            Este texto es informativo y debe ser revisado y completado por
            Florcar antes de publicar el sitio, de acuerdo con sus prácticas
            reales de tratamiento de datos.
          </p>
        </div>
      </section>
    </main>
  );
}
