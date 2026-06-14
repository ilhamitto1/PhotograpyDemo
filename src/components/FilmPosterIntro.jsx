import { motion } from "framer-motion";

export default function FilmPosterIntro() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden film-gradient px-6 py-10 md:px-12 md:py-14">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.12] mix-blend-multiply"
        style={{ backgroundImage: "url(/assets/foto4.jpeg)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.15)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(196,134,90,0.12)_0%,transparent_50%)]" />

      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="relative z-10 text-center text-[10px] font-medium uppercase tracking-[0.35em] text-film-black/70 md:text-xs"
      >
        Burhan Rahimli — Photographer / Videographer
      </motion.p>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-2 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          className="mb-6 text-[10px] uppercase tracking-[0.5em] text-film-black/50 md:text-xs"
        >
          Bakı / Naxçıvan
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="max-w-5xl text-balance text-2xl font-extrabold uppercase leading-[1.08] tracking-tight text-film-black sm:text-3xl md:text-5xl lg:text-6xl"
        >
          Hekayənizi kadr-kadr yaşadırıq
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="font-serif mt-8 max-w-xl text-lg italic leading-relaxed text-film-black/75 md:text-xl"
        >
          Toy, nişan, məzuniyyət və sevgi hekayələri üçün cinematic foto və
          video çəkiliş.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="relative z-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
      >
        <button
          onClick={() => scrollTo("booking")}
          className="w-full max-w-xs border border-film-black/20 bg-film-black px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-all hover:bg-film-charcoal sm:w-auto"
        >
          Çəkiliş üçün müraciət et
        </button>
        <button
          onClick={() => scrollTo("portfolio")}
          className="w-full max-w-xs border border-film-black/30 bg-transparent px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-film-black transition-all hover:bg-film-black/10 sm:w-auto"
        >
          Portfolioya bax
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="relative z-10 mt-10 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[9px] uppercase tracking-[0.3em] text-film-black/40">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="h-8 w-px bg-film-black/30"
          />
        </div>
      </motion.div>
    </section>
  );
}
