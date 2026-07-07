"use client";

import { FormEvent, useState } from "react";

const destinos = [
  "Escapada Mediterránea",
  "Ruta del Sudeste Asiático",
  "Aventura Patagónica",
  "Safari Premium",
  "Islas Paradisíacas",
  "Viaje a medida",
];

export default function ContactoSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#0a0a0a] px-6 py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(212,175,55,0.08)_0%,_transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-[#d4af37]">
            Reserva tu viaje
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Contacto
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">
            Cuéntanos tu idea y te prepararemos una propuesta personalizada sin
            compromiso.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          {submitted ? (
            <div className="rounded-2xl border border-[#d4af37]/40 bg-white/[0.03] p-10 text-center">
              <p className="text-2xl font-semibold text-white">
                ¡Solicitud enviada!
              </p>
              <p className="mt-4 text-white/70">
                Nos pondremos en contacto contigo en menos de 24 horas.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-2 block text-sm font-medium uppercase tracking-wider text-white/70"
                  >
                    Nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium uppercase tracking-wider text-white/70"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="telefono"
                    className="mb-2 block text-sm font-medium uppercase tracking-wider text-white/70"
                  >
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    placeholder="+34 600 000 000"
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="personas"
                    className="mb-2 block text-sm font-medium uppercase tracking-wider text-white/70"
                  >
                    Personas
                  </label>
                  <input
                    id="personas"
                    name="personas"
                    type="number"
                    min={1}
                    defaultValue={2}
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white outline-none transition-colors focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="destino"
                    className="mb-2 block text-sm font-medium uppercase tracking-wider text-white/70"
                  >
                    Destino
                  </label>
                  <select
                    id="destino"
                    name="destino"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white outline-none transition-colors focus:border-[#d4af37]"
                  >
                    <option value="">Selecciona una experiencia</option>
                    {destinos.map((destino) => (
                      <option key={destino} value={destino}>
                        {destino}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="fecha"
                    className="mb-2 block text-sm font-medium uppercase tracking-wider text-white/70"
                  >
                    Fecha de salida
                  </label>
                  <input
                    id="fecha"
                    name="fecha"
                    type="date"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white outline-none transition-colors focus:border-[#d4af37] [color-scheme:dark]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="mensaje"
                    className="mb-2 block text-sm font-medium uppercase tracking-wider text-white/70"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    placeholder="Cuéntanos qué tipo de viaje buscas..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full rounded-full bg-[#d4af37] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#0a0a0a] transition-colors hover:bg-[#e6c04a]"
              >
                Enviar solicitud de reserva
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
