import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ASSISTANT_FEATURES } from "../data/content";

function ChatBubble({ isUser, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-vintage-green text-cream"
            : "rounded-bl-sm bg-film-charcoal text-cream/90"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default function BookingAssistant() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden bg-film-black py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(139,158,124,0.08)_0%,transparent_60%)]" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-vintage-green" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-vintage-green-light">
                04 — AI Köməkçi
              </p>
            </div>

            <h2 className="text-3xl font-bold uppercase tracking-tight text-cream md:text-4xl">
              Ağıllı rezervasiya köməkçisi
            </h2>

            <p className="font-serif mt-6 text-xl italic leading-relaxed text-cream/70">
              AI köməkçi müştərinin suallarını cavablandırır, boş tarixləri
              yoxlayır və müraciəti avtomatik toplayır.
            </p>

            <ul className="mt-10 space-y-4">
              {ASSISTANT_FEATURES.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  className="flex items-center gap-4 text-sm text-cream/60"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-vintage-green/30 text-[10px] text-vintage-green">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {feature}
                </motion.li>
              ))}
            </ul>

            <p className="mt-10 text-[10px] uppercase tracking-[0.3em] text-cream/30">
              Powered by SalesGhost
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-vintage-green/20 to-warm-yellow/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-cream/10 bg-film-charcoal">
              <div className="flex items-center gap-3 border-b border-cream/10 px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-vintage-green/20 text-sm font-bold text-vintage-green">
                  BR
                </div>
                <div>
                  <p className="text-sm font-medium text-cream">
                    Burhan Rahimli AI
                  </p>
                  <p className="text-[10px] text-cream/40">Onlayn · Cavab verir</p>
                </div>
              </div>

              <div className="space-y-4 p-5">
                <ChatBubble isUser delay={0.3}>
                  Toy çəkilişi üçün boş tarix var?
                </ChatBubble>
                <ChatBubble delay={0.5}>
                  Tarixi qeyd edin, uyğun paketləri və müsaitliyi yoxlayaq.
                </ChatBubble>
                <ChatBubble isUser delay={0.7}>
                  15 avqust, Bakı
                </ChatBubble>
                <ChatBubble delay={0.9}>
                  Əla! Full Day Story paketi uyğundur. Müraciət formasını
                  doldura bilərsiniz və ya WhatsApp-a yönləndirilə bilərsiniz.
                </ChatBubble>
              </div>

              <div className="border-t border-cream/10 p-4">
                <div className="flex items-center gap-3 rounded-full border border-cream/10 bg-film-black/50 px-4 py-3">
                  <span className="flex-1 text-sm text-cream/30">
                    Mesaj yazın...
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-vintage-green text-xs text-cream">
                    →
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
