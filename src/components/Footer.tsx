import { sectionLinks } from "@/lib/navigation";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 sm:flex-row sm:justify-between">
        <p className="text-xl font-semibold tracking-tight text-white">
          Tuclick<span className="text-[#d4af37]">viajero</span>
        </p>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {sectionLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-white/50 transition-colors hover:text-[#d4af37]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-8 text-center text-sm text-white/40">
        © {new Date().getFullYear()} Tuclickviajero. Todos los derechos reservados.
      </p>
    </footer>
  );
}
