import Link from "next/link";

type Service = {
  title: string;
  description: string;
  benefit: string;
  href: string;
  slug: string;
};

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20">
      <path d="M4 10h11M10 4l6 6-6 6" />
    </svg>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="wrap page-intro-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro-description">{description}</p>
      </div>
    </section>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <span className="service-card-kicker">{service.slug === "fletes" ? "02" : "01"}</span>
      <div className="service-card-icon" aria-hidden="true">
        {service.slug === "fletes" ? "↗" : "▤"}
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <p className="service-benefit">{service.benefit}</p>
      <Link className="text-link" href={service.href}>
        Conocer el servicio <ArrowIcon />
      </Link>
    </article>
  );
}

export function ContactValue({
  value,
  fallback,
}: {
  value: string;
  fallback: string;
}) {
  return value || <span className="pending-value">{fallback}</span>;
}

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Ruta de navegación" className="breadcrumb">
      <Link href="/">Inicio</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function ActionBand({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="action-band">
      <div className="wrap action-band-inner">
        <div>
          <p className="eyebrow eyebrow-light">Hablemos</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="button button-white" href="/cotizar">
          Solicitar cotización <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
