import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CONTACT } from "../data/content";

const creditLines = [
  "Director of Photography",
  "Burhan Rahimli",
  "",
  "Locations",
  "Bakı · Naxçıvan",
  "",
  "Specializing in",
  "Wedding · Graduation · Love Stories",
  "Cinematic Photo & Video",
];

export default function FinalCredits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="relative overflow-hidden bg-film-black py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-film-charcoal via-film-black to-film-black" />

      <div ref={ref} className="relative mx-auto max-w-3xl px-6 text-center md:px-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-[10px] uppercase tracking-[0.4em] text-cream/30"
        >
          06 — Son
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-serif mx-auto mt-10 max-w-2xl text-3xl italic leading-relaxed text-cream md:text-4xl lg:text-5xl"
        >
          Bir gün bu anlara yenidən baxanda, yaxşı ki çəkdirmişik deyəcəksiniz.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 1 }}
          className="my-16 space-y-2"
        >
          {creditLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: line ? 1 : 0, y: 0 } : {}}
              transition={{ delay: 0.8 + i * 0.08 }}
              className={`text-sm tracking-widest ${
                line === "Burhan Rahimli"
                  ? "text-lg font-semibold uppercase text-warm-yellow"
                  : "text-cream/40"
              }`}
            >
              {line || "\u00A0"}
            </motion.p>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          onClick={() =>
            document
              .getElementById("booking")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="border border-cream/20 px-10 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-cream transition-all hover:border-warm-yellow hover:text-warm-yellow"
        >
          Rezervasiya üçün yazın
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-16 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-12"
        >
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 text-cream/50 transition-colors hover:text-cream"
          >
            <span className="text-[10px] uppercase tracking-[0.3em]">Instagram</span>
            <span className="text-sm">{CONTACT.instagramHandle}</span>
          </a>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 text-cream/50 transition-colors hover:text-cream"
          >
            <span className="text-[10px] uppercase tracking-[0.3em]">WhatsApp</span>
            <span className="text-sm">{CONTACT.whatsappDisplay}</span>
          </a>
          <a
            href={CONTACT.phone}
            className="group flex flex-col items-center gap-2 text-cream/50 transition-colors hover:text-cream"
          >
            <span className="text-[10px] uppercase tracking-[0.3em]">Telefon</span>
            <span className="text-sm">{CONTACT.phoneDisplay}</span>
          </a>
        </motion.div>

        <p className="mt-20 text-[9px] uppercase tracking-[0.4em] text-cream/20">
          © {new Date().getFullYear()} Burhan Rahimli · Bütün hüquqlar qorunur
        </p>
      </div>
    </section>
  );
}
