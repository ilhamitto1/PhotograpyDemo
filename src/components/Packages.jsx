import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PACKAGES } from "../data/content";

export default function Packages() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden bg-cream py-20 text-film-black md:py-28">
      <div className="absolute -right-32 top-20 h-64 w-64 rounded-full bg-vintage-green/10 blur-3xl" />
      <div className="absolute -left-20 bottom-20 h-48 w-48 rounded-full bg-warm-yellow/10 blur-3xl" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-film-black/40">
            03 — Paketlər
          </p>
          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Hekayənizə uyğun paket
          </h2>
          <p className="font-serif mx-auto mt-4 max-w-lg text-lg italic text-film-black/60">
            Hər paket tam xatirə təcrübəsi üçün hazırlanıb
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {PACKAGES.map((pkg, i) => (
            <motion.article
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.7 }}
              className={`relative flex flex-col border p-8 transition-all duration-500 ${
                pkg.highlight
                  ? "border-film-black bg-film-black text-cream md:-translate-y-4"
                  : "border-film-black/15 bg-cream-dark/50 hover:border-film-black/30"
              }`}
            >
              {pkg.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-warm-yellow px-4 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-film-black">
                  Populyar
                </span>
              )}

              <p className="text-[10px] uppercase tracking-[0.3em] opacity-50">
                Paket {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-2xl font-bold uppercase tracking-tight">
                {pkg.name}
              </h3>
              <p
                className={`font-serif mt-2 text-base italic ${pkg.highlight ? "text-cream/70" : "text-film-black/60"}`}
              >
                {pkg.tagline}
              </p>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed opacity-80"
                  >
                    <span
                      className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${pkg.highlight ? "bg-warm-yellow" : "bg-muted-orange"}`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-current/10 pt-6">
                <p className="text-xs uppercase tracking-[0.2em] opacity-50">
                  Qiymət üçün müraciət edin
                </p>
                <button
                  onClick={() =>
                    document
                      .getElementById("booking")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className={`mt-4 w-full py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-all ${
                    pkg.highlight
                      ? "bg-warm-yellow text-film-black hover:bg-warm-yellow/90"
                      : "border border-film-black/20 hover:bg-film-black hover:text-cream"
                  }`}
                >
                  Müraciət et
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
