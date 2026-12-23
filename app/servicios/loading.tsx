export default function LoadingServices() {
  return (
    <main aria-busy="true" id="contenido">
      <section className="page-intro">
        <div className="wrap page-intro-inner">
          <p className="eyebrow">Servicios</p>
          <p className="sr-only" role="status">Cargando categorías de servicio</p>
          <div aria-hidden="true" className="skeleton skeleton-title" />
          <div aria-hidden="true" className="skeleton skeleton-description" />
        </div>
      </section>
      <section className="section">
        <div aria-hidden="true" className="wrap category-list">
          <div className="category-row skeleton-row">
            <div className="skeleton skeleton-thumb" />
            <div className="skeleton skeleton-label" />
            <div className="skeleton skeleton-chevron" />
          </div>
          <div className="category-row skeleton-row">
            <div className="skeleton skeleton-thumb" />
            <div className="skeleton skeleton-label" />
            <div className="skeleton skeleton-chevron" />
          </div>
        </div>
      </section>
    </main>
  );
}
