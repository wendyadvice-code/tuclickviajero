import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1506924319450-e369421215f2?q=80&w=800&auto=format&fit=crop",
    alt: "Atardecer en Santorini",
    label: "Santorini, Grecia",
    className: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    alt: "Playa tropical con aguas cristalinas",
    label: "Maldivas",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop",
    alt: "Carretera entre montañas",
    label: "Patagonia",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop",
    alt: "Mapa y accesorios de viaje",
    label: "Planifica tu ruta",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
    alt: "Safari en la sabana africana",
    label: "Safari, Kenia",
    className: "sm:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4d5ea1?q=80&w=800&auto=format&fit=crop",
    alt: "Lago de montaña al amanecer",
    label: "Alpes Suizos",
    className: "",
  },
];

export default function GaleriaSection() {
  return (
    <section
      id="galeria"
      className="relative overflow-hidden bg-[#0a0a0a] px-6 py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.08)_0%,_transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-[#d4af37]">
            Momentos inolvidables
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Galería
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">
            Un vistazo a los destinos y experiencias que nuestros viajeros han
            vivido con nosotros.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-2 sm:auto-rows-[220px]">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className={`group relative min-h-[220px] overflow-hidden rounded-2xl border border-white/10 ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="absolute bottom-0 left-0 right-0 translate-y-2 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-sm font-medium uppercase tracking-wider text-[#d4af37]">
                  {photo.label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
