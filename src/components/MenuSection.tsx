const menuItems = [
  {
    category: "Europa",
    title: "Escapada Mediterránea",
    description:
      "Costa azul, gastronomía local y ciudades con encanto en un viaje de 7 días.",
    price: "Desde 890 €",
  },
  {
    category: "Asia",
    title: "Ruta del Sudeste Asiático",
    description:
      "Templos, playas paradisíacas y mercados vibrantes entre tres países icónicos.",
    price: "Desde 1.450 €",
  },
  {
    category: "América",
    title: "Aventura Patagónica",
    description:
      "Glaciares, trekking y naturaleza salvaje en uno de los rincones más remotos del planeta.",
    price: "Desde 1.200 €",
  },
  {
    category: "África",
    title: "Safari Premium",
    description:
      "Observación de fauna en reservas exclusivas con alojamiento de lujo incluido.",
    price: "Desde 2.100 €",
  },
  {
    category: "Caribe",
    title: "Islas Paradisíacas",
    description:
      "Aguas cristalinas, resorts boutique y experiencias de buceo para desconectar.",
    price: "Desde 980 €",
  },
  {
    category: "Personalizado",
    title: "Viaje a medida",
    description:
      "Diseñamos contigo el itinerario perfecto según tus fechas, presupuesto y preferencias.",
    price: "Consultar",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="relative overflow-hidden bg-[#0a0a0a] px-6 py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(212,175,55,0.08)_0%,_transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-[#d4af37]">
            Nuestras propuestas
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Menú
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">
            Selecciona entre nuestras experiencias más solicitadas o pide un
            viaje completamente personalizado.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-all hover:border-[#d4af37]/40 hover:bg-white/[0.05]"
            >
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#d4af37]">
                {item.category}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-white/65">
                {item.description}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-lg font-semibold text-[#d4af37]">
                  {item.price}
                </span>
                <a
                  href="#contacto"
                  className="text-sm font-medium uppercase tracking-wider text-white/70 transition-colors group-hover:text-[#d4af37]"
                >
                  Ver detalle →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
