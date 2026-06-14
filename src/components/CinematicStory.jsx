import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import CinematicVideo from "./CinematicVideo";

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
      className="relative overflow-hidden bg-film-black py-12 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-0 lg:grid-cols-2 lg:items-center lg:gap-0 lg:px-12">
        {/* Single video instance — responsive placement, no duplicate loads */}
        <div className="order-1 w-full lg:order-2 lg:px-0 lg:pl-8">
          <div className="w-full lg:mx-0">
            <CinematicVideo
              aspectClass="aspect-[9/16] max-h-[85vh] lg:aspect-[4/5] lg:max-h-none"
              priority
              parallax
            />
          </div>
          <div className="relative mx-auto hidden max-w-7xl lg:block">
            <div className="absolute -bottom-4 -left-4 h-24 w-24 border border-vintage-green/30" />
            <div className="absolute -right-4 -top-4 h-16 w-16 bg-warm-yellow/20" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 order-2 px-6 lg:order-1 lg:pr-16 lg:pl-0"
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
      </div>
    </section>
  );
}
