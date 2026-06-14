import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const TAGS = [
  "Wedding",
  "Graduation",
  "Love Story",
  "Video Shoot",
  "Outdoor Session",
];

export default function CinematicStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-film-black py-20 md:py-32"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:flex-row lg:items-center lg:gap-0 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 lg:w-1/2 lg:pr-16"
        >
          <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-vintage-green-light">
            01 — Hekayə
          </p>

          <h2 className="font-serif text-3xl leading-snug text-cream md:text-4xl lg:text-5xl">
            Hər çəkiliş sadəcə foto deyil.
            <span className="mt-4 block text-cream/60">
              Bu, illər sonra yenidən hiss ediləcək bir xatirədir.
            </span>
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            {TAGS.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="border border-cream/15 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-cream/70"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <p className="mt-12 max-w-md text-sm leading-relaxed text-cream/40">
            Burhan Rahimli — Bakı və Naxçıvanda toy, nişan, məzuniyyət və sevgi
            hekayələrini cinematic üslubda çəkir.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="relative lg:w-1/2"
        >
          <div className="film-frame relative aspect-[3/4] overflow-hidden md:aspect-[4/5]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover opacity-80"
              poster="/assets/foto5.jpeg"
            >
              <source src="/assets/video1.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-film-black/60 via-transparent to-film-black/20" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-cream/50">
                Cinematic Preview
              </p>
              <p className="font-serif mt-2 text-xl italic text-cream/90">
                Anlar kadr-kadr yaşanır
              </p>
            </div>

            <div className="absolute left-4 top-4 flex gap-1">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-2 w-2 rounded-full border border-cream/30"
                />
              ))}
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 hidden h-24 w-24 border border-vintage-green/30 md:block" />
          <div className="absolute -right-4 -top-4 hidden h-16 w-16 bg-warm-yellow/20 md:block" />
        </motion.div>
      </div>
    </section>
  );
}
