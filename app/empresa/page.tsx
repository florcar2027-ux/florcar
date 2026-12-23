import type { Metadata } from "next";
import Link from "next/link";
import { ActionBand, Breadcrumb } from "../site-components";

export const metadata: Metadata = {
  title: "Empresa",
  description:
    "Conoce Florcar, empresa dedicada al transporte de carga y fletes para particulares y empresas.",
};

export default function EmpresaPage() {
  return (
    <main id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <Breadcrumb current="Empresa" />
          <p className="eyebrow">Sobre Florcar</p>
          <h1>
            Transporte con atención <span>cercana.</span>
          </h1>
          <p className="page-intro-description">
            Una empresa dedicada al transporte de carga y fletes, para personas
            y empresas.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap company-layout">
          <div className="section-heading">
            <p className="eyebrow">Quiénes somos</p>
            <h2>
              Cada traslado empieza por <span>escuchar.</span>
            </h2>
          </div>
          <div className="section-copy company-copy">
            <p className="lead">
              Florcar se dedica al transporte de carga y fletes. Atendemos
              solicitudes de particulares y empresas, coordinando cada servicio
              según la información y las necesidades compartidas por el cliente.
            </p>
            <p>
              Buscamos entregar una experiencia clara y personalizada desde la
              primera consulta. Los antecedentes de historia y misión de la
              empresa se publicarán cuando sean confirmados oficialmente.
            </p>
            <Link className="text-link" href="/servicios">
              Conoce nuestros servicios <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-heading centered-heading">
            <p className="eyebrow">Nuestra forma de trabajar</p>
            <h2>
              Principios para una coordinación <span>clara.</span>
            </h2>
            <p className="section-copy">
              La atención personalizada, la comunicación directa y el cuidado
              en la coordinación guían la forma en que queremos atender cada
              solicitud.
            </p>
          </div>
          <div className="principle-grid">
            <article><span>01</span><h3>Escuchar</h3><p>Entender lo que cada cliente necesita trasladar.</p></article>
            <article><span>02</span><h3>Coordinar</h3><p>Revisar y acordar los detalles antes del servicio.</p></article>
            <article><span>03</span><h3>Acompañar</h3><p>Mantener una comunicación cercana durante la gestión.</p></article>
          </div>
          <p className="editable-note">
            La historia, misión y valores corporativos oficiales de Florcar
            están pendientes de confirmación por la empresa.
          </p>
        </div>
      </section>

      <ActionBand
        description="Cuéntanos los detalles y coordinemos el siguiente paso."
        title="¿Necesitas un traslado?"
      />
    </main>
  );
}
