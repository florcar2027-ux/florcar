import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { florcarServices } from "./site-config";
import { ArrowIcon, ServiceCard } from "./site-components";
import VehicleShowcase from "./vehicle-showcase";

export const metadata: Metadata = {
  description:
    "Conoce Florcar y solicita información sobre transporte de carga y fletes para particulares y empresas.",
};

const steps = [
  ["01", "Cuéntanos qué necesitas", "Comparte los datos principales de tu traslado."],
  ["02", "Evaluamos tu solicitud", "Revisamos los requerimientos que nos compartas."],
  ["03", "Preparamos una cotización", "Recibe una propuesta para revisar y coordinar."],
  ["04", "Coordinamos el servicio", "Acordamos los detalles antes de realizar el traslado."],
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1717117915754-02f161b861e4?auto=format&fit=crop&w=1000&q=80",
    alt: "Imagen referencial de un camión de carga en una carretera abierta.",
    label: "Transporte de carga",
  },
  {
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    alt: "Imagen referencial de una zona de almacenamiento y carga.",
    label: "Carga",
  },
  {
    src: "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=800&q=80",
    alt: "Imagen referencial de un camión de carga en movimiento.",
    label: "Fletes",
  },
];

export default function Home() {
  return (
    <main>
      <section aria-labelledby="home-title" className="home-hero">
        <div className="wrap home-hero-inner">
          <div className="home-hero-copy">
            <p className="eyebrow eyebrow-light">Transporte de carga y fletes</p>
            <h1 id="home-title">
              Movemos tu carga con <span>confianza.</span>
            </h1>
            <p className="home-hero-description">
              Soluciones de transporte de carga y fletes para particulares y
              empresas. Cuéntanos qué necesitas y coordinemos cada detalle.
            </p>
            <div className="button-row">
              <Link className="button button-red" href="/cotizar">
                Cotizar ahora <ArrowIcon />
              </Link>
              <Link className="button button-ghost" href="/servicios">
                Ver servicios
              </Link>
            </div>
            <p className="hero-image-note">
              La imagen es referencial y se reemplazará por una fotografía real
              de Florcar.
            </p>
          </div>
          <div className="home-hero-photo">
            <Image
              alt="Imagen referencial de un camión de carga en movimiento."
              className="home-hero-image"
              height={980}
              priority
              src="https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=1400&q=85"
              unoptimized
              width={1200}
            />
            <span className="photo-caption">Florcar · imagen referencial</span>
          </div>
        </div>
      </section>

      <section aria-label="Servicios principales" className="service-ribbon">
        <div className="wrap ribbon-inner">
          <span>Transporte de carga</span>
          <span aria-hidden="true" className="ribbon-separator">/</span>
          <span>Fletes</span>
          <span aria-hidden="true" className="ribbon-separator">/</span>
          <span>Atención a particulares y empresas</span>
        </div>
      </section>

      <section aria-labelledby="home-about-title" className="section home-about">
        <div className="wrap split-layout">
          <div className="section-heading">
            <p className="eyebrow">Florcar</p>
            <h2 id="home-about-title">
              Transporte con una atención <span>cercana.</span>
            </h2>
          </div>
          <div className="section-copy">
            <p className="lead">
              Florcar se dedica al transporte de carga y fletes. Atendemos
              solicitudes de personas y empresas, coordinando cada servicio
              según la información que nos comparte cada cliente.
            </p>
            <p>
              Queremos que cotizar y coordinar un traslado sea un proceso claro.
              La historia y misión oficiales se incorporarán cuando la empresa
              las confirme.
            </p>
            <Link className="text-link" href="/empresa">
              Conoce Florcar <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="wrap promise-list">
          <div><span>01</span><strong>Atención personalizada</strong></div>
          <div><span>02</span><strong>Comunicación directa</strong></div>
          <div><span>03</span><strong>Coordinación clara</strong></div>
        </div>
      </section>

      <section aria-labelledby="home-services-title" className="section section-tint">
        <div className="wrap">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow">Lo que hacemos</p>
              <h2 id="home-services-title">
                Nuestros <span>servicios.</span>
              </h2>
            </div>
            <Link className="text-link" href="/servicios">
              Ver todos los servicios <ArrowIcon />
            </Link>
          </div>
          <div className="service-cards">
            {florcarServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <VehicleShowcase />

      <section aria-labelledby="home-benefits-title" className="section benefits-section">
        <div className="wrap benefits-layout">
          <div className="section-heading">
            <p className="eyebrow">Nuestro compromiso</p>
            <h2 id="home-benefits-title">
              Una forma de trabajar <span>contigo.</span>
            </h2>
            <p className="section-copy">
              Queremos ofrecer una experiencia clara y personalizada desde la
              primera consulta hasta la coordinación del traslado.
            </p>
            <Link className="button button-navy" href="/cotizar">
              Cuéntanos tu proyecto <ArrowIcon />
            </Link>
          </div>
          <div className="benefit-list">
            <article>
              <span>01</span>
              <div>
                <h3>Atención personalizada</h3>
                <p>Escuchamos los detalles de cada solicitud.</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Comunicación directa</h3>
                <p>Coordinación cercana para resolver dudas.</p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Propuestas a medida</h3>
                <p>Evaluamos los requerimientos que nos compartas.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-process-title" className="section section-navy">
        <div className="wrap">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow eyebrow-light">Así trabajamos</p>
              <h2 id="home-process-title">
                Tu traslado, <span>paso a paso.</span>
              </h2>
            </div>
            <Link className="text-link text-link-light" href="/cotizar">
              Iniciar una cotización <ArrowIcon />
            </Link>
          </div>
          <ol className="process-list">
            {steps.map(([number, title, description]) => (
              <li key={number}>
                <span className="process-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="home-gallery-title" className="section">
        <div className="wrap">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow">Galería</p>
              <h2 id="home-gallery-title">
                En movimiento, <span>siempre.</span>
              </h2>
            </div>
            <p className="section-copy gallery-disclaimer">
              Fotografías referenciales. Reemplazar por imágenes reales de
              Florcar antes de publicar.
            </p>
          </div>
          <div className="home-gallery">
            {gallery.map((image) => (
              <figure key={image.src}>
                <Image
                  alt={image.alt}
                  height={520}
                  loading="lazy"
                  src={image.src}
                  unoptimized
                  width={800}
                />
                <figcaption>{image.label} <span>Imagen referencial</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="wrap closing-cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">¿Tienes un traslado en mente?</p>
            <h2>Conversemos sobre lo que necesitas.</h2>
          </div>
          <Link className="button button-white" href="/cotizar">
            Solicitar cotización <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
