export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 pt-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.12)_0%,_transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,_transparent_60%,_rgba(10,10,10,0.9)_100%)]"
      />

      <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-[#d4af37]">
          Tu próximo destino, a un click
        </p>

        <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl md:text-8xl">
          Tuclick
          <span className="text-[#d4af37]">viajero</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
          Descubre experiencias únicas, planifica tu aventura y viaja con
          confianza. El mundo te espera.
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <a
            href="#menu"
            className="rounded-full bg-[#d4af37] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#0a0a0a] transition-colors hover:bg-[#e6c04a]"
          >
            Explorar destinos
          </a>
          <a
            href="#sobre-nosotros"
            className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            Saber más
          </a>
        </div>
      </div>
    </section>
  );
}
