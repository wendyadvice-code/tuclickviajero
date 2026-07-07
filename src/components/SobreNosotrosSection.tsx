const values = [
  {
    title: "Pasión por viajar",
    description:
      "Cada ruta que diseñamos nace de la curiosidad por descubrir culturas, paisajes y momentos inolvidables.",
  },
  {
    title: "Atención personalizada",
    description:
      "Escuchamos tus sueños y los convertimos en itinerarios a medida, con el detalle que mereces.",
  },
  {
    title: "Confianza total",
    description:
      "Transparencia en cada paso: presupuestos claros, soporte continuo y experiencias verificadas.",
  },
];

export default function SobreNosotrosSection() {
  return (
    <section
      id="sobre-nosotros"
      className="relative overflow-hidden bg-[#0a0a0a] px-6 py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.08)_0%,_transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-[#d4af37]">
            Conócenos
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Sobre nosotros
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">
            En Tuclickviajero creemos que viajar transforma. Somos un equipo de
            apasionados del turismo que conecta a las personas con destinos
            extraordinarios, simplificando cada etapa del camino.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-[#d4af37]/40 hover:bg-white/[0.05]"
            >
              <div className="mb-5 h-px w-12 bg-[#d4af37] transition-all group-hover:w-16" />
              <h3 className="text-xl font-semibold text-white">{value.title}</h3>
              <p className="mt-4 leading-relaxed text-white/65">
                {value.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center justify-center gap-10 border-t border-white/10 pt-16 sm:flex-row sm:gap-20">
          <div className="text-center">
            <p className="text-4xl font-bold text-[#d4af37]">+500</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-white/60">
              Viajeros felices
            </p>
          </div>
          <div className="hidden h-12 w-px bg-white/10 sm:block" />
          <div className="text-center">
            <p className="text-4xl font-bold text-[#d4af37]">30+</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-white/60">
              Destinos
            </p>
          </div>
          <div className="hidden h-12 w-px bg-white/10 sm:block" />
          <div className="text-center">
            <p className="text-4xl font-bold text-[#d4af37]">10</p>
            <p className="mt-2 text-sm uppercase tracking-wider text-white/60">
              Años de experiencia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
