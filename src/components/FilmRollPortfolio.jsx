import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { PORTFOLIO_FRAMES } from "../data/content";
import LazyImage from "./LazyImage";

function FrameCard({ frame, index }) {
  const [hovered, setHovered] = useState(false);

  const sizeClasses = {
    "frame-tall": "w-[280px] md:w-[320px] aspect-[3/4]",
    "frame-polaroid": "w-[260px] md:w-[280px]",
    "frame-wide": "w-[340px] md:w-[400px] aspect-[16/10]",
    "frame-square": "w-[240px] md:w-[280px] aspect-square",
    "frame-magazine": "w-[360px] md:w-[420px] aspect-[4/3]",
  };

  const isPolaroid = frame.style === "frame-polaroid";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.7 }}
      className={`shrink-0 ${sizeClasses[frame.style]}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {isPolaroid ? (
        <div className="polaroid rotate-[-2deg] transition-transform duration-500 hover:rotate-0">
          <div className="aspect-[4/5] overflow-hidden">
            <LazyImage
              src={frame.src}
              alt={frame.label}
              className={hovered ? "scale-110" : "scale-100"}
            />
          </div>
          <p className="mt-3 text-center font-serif text-sm italic text-film-black/60">
            {frame.label}
          </p>
        </div>
      ) : (
        <div className="film-frame group relative h-full overflow-hidden bg-film-charcoal">
          <LazyImage
            src={frame.src}
            alt={frame.label}
            className={hovered ? "scale-105" : "scale-100"}
          />
          <div className="absolute inset-x-0 top-0 h-6 bg-film-black/40" />
          <div className="absolute inset-x-0 bottom-0 h-6 bg-film-black/40" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
            className="absolute inset-0 flex items-end bg-gradient-to-t from-film-black/70 via-transparent to-transparent p-6"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-warm-yellow">
                Frame {String(index + 1).padStart(2, "0")}
              </p>
              <p className="font-serif mt-1 text-xl text-cream">{frame.label}</p>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

export default function FilmRollPortfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="portfolio" className="relative bg-film-charcoal py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream/10 to-transparent" />

      <div ref={ref} className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-vintage-green">
              02 — Portfolio
            </p>
            <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-cream md:text-5xl">
              Film Roll
            </h2>
          </div>
          <p className="max-w-sm text-sm text-cream/40">
            Hər kadr ayrı bir hekayədir. Sürüşdürün və kəşf edin.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-1/2 z-10 hidden h-px w-full -translate-y-1/2 bg-cream/5 md:block" />

        <div className="hide-scrollbar flex gap-6 overflow-x-auto px-6 pb-8 pt-4 md:gap-8 md:px-12">
          {PORTFOLIO_FRAMES.map((frame, i) => (
            <FrameCard key={frame.id} frame={frame} index={i} />
          ))}
        </div>

        <div className="mx-auto mt-4 flex max-w-7xl items-center gap-4 px-6 md:px-12">
          <div className="h-px flex-1 bg-cream/10" />
          <span className="text-[9px] uppercase tracking-[0.3em] text-cream/30">
            ← Sürüşdür →
          </span>
          <div className="h-px flex-1 bg-cream/10" />
        </div>
      </div>
    </section>
  );
}
