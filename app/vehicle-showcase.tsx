import Image from "next/image";

const vehicles = [
  {
    src: "/vehiculos/camion-plataforma.webp",
    alt: "Camión blanco con plataforma abierta, imagen referencial.",
    title: "Camión con plataforma",
    width: 1600,
    height: 900,
  },
  {
    src: "/vehiculos/camion-liviano-barandas.webp",
    alt: "Camión blanco con barandas laterales, imagen referencial.",
    title: "Camión con barandas",
    width: 1448,
    height: 1086,
  },
  {
    src: "/vehiculos/furgon-carga.webp",
    alt: "Furgón blanco de carga con carrocería cerrada, imagen referencial.",
    title: "Furgón cerrado",
    width: 1600,
    height: 900,
  },
  {
    src: "/vehiculos/camion-barandas.webp",
    alt: "Camión rojo con plataforma y barandas, imagen referencial.",
    title: "Camión de carga con barandas",
    width: 1536,
    height: 1024,
  },
];

export default function VehicleShowcase() {
  return (
    <section
      aria-labelledby="vehicle-showcase-title"
      className="section vehicle-section"
    >
      <div className="wrap">
        <div className="vehicle-section-heading">
          <p className="eyebrow">Vehículos de referencia</p>
          <h2 id="vehicle-showcase-title">
            Alternativas para el <span>traslado.</span>
          </h2>
          <p>
            Estos ejemplos muestran los tipos de vehículos considerados. El
            vehículo y su disponibilidad se confirmarán al cotizar.
          </p>
        </div>
        <div className="vehicle-grid">
          {vehicles.map((vehicle) => (
            <figure className="vehicle-card" key={vehicle.src}>
              <div className="vehicle-image-frame">
                <Image
                  alt={vehicle.alt}
                  className="vehicle-image"
                  height={vehicle.height}
                  quality={90}
                  sizes="(max-width: 720px) 44vw, (max-width: 1000px) 46vw, 288px"
                  src={vehicle.src}
                  width={vehicle.width}
                />
              </div>
              <figcaption>
                <strong>{vehicle.title}</strong>
                <span>Imagen referencial</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
