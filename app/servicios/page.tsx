import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ActionBand, Breadcrumb } from "../site-components";
import { florcarServices } from "../site-config";

const serviceImages = {
  "transporte-de-carga": {
    src: "https://images.unsplash.com/photo-1717117915754-02f161b861e4?auto=format&fit=crop&w=500&q=78",
    alt: "Imagen referencial de un camión de carga en una carretera.",
  },
  fletes: {
    src: "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=500&q=78",
    alt: "Imagen referencial de un camión de carga en movimiento.",
  },
};

export const metadata: Metadata = {
  title: "Servicios de transporte de carga y fletes",
  description:
    "Revisa los servicios confirmados de Florcar: transporte de carga y fletes. Consulta y solicita una cotización.",
};

export default function ServiciosPage() {
  return (
    <main id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <Breadcrumb current="Servicios" />
          <p className="eyebrow">Lo que hacemos</p>
          <h1>
            Transporte de carga y <span>fletes.</span>
          </h1>
          <p className="page-intro-description">
            Conoce los servicios confirmados de Florcar y cuéntanos qué
            necesitas trasladar.
          </p>
        </div>
      </section>

      <section className="section category-section" id="categorias">
        <div className="wrap">
          <div className="category-section-heading">
            <h2>Elige una categoría</h2>
            <p>Toca una opción para ver más información del servicio.</p>
          </div>
          <div className="category-list">
            {florcarServices.map((service) => {
              const image = serviceImages[service.slug as keyof typeof serviceImages];
              return (
                <Link
                  className="category-row"
                  href={service.href}
                  key={service.slug}
                >
                  <Image
                    alt={image.alt}
                    className="category-thumb"
                    height={160}
                    loading="lazy"
                    src={image.src}
                    unoptimized
                    width={180}
                  />
                  <span className="category-title">{service.title}</span>
                  <span aria-hidden="true" className="category-chevron">›</span>
                </Link>
              );
            })}
          </div>
          <div className="service-confirmation">
            <strong>¿Tienes otro requerimiento?</strong>
            <p>
              Compártenos los detalles para revisarlos. Solo publicaremos
              nuevos servicios cuando Florcar los confirme.
            </p>
          </div>
        </div>
      </section>
      <ActionBand
        description="Comparte el origen, destino y los detalles relevantes de tu traslado."
        title="Solicita información para tu servicio."
      />
    </main>
  );
}
