import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SHOOT_TYPES } from "../data/content";

const initialForm = {
  name: "",
  phone: "",
  shootType: "",
  date: "",
  location: "",
  note: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Ad və soyad tələb olunur";
    if (!form.phone.trim()) next.phone = "Telefon nömrəsi tələb olunur";
    if (!form.shootType) next.shootType = "Çəkiliş növünü seçin";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <section
      id="booking"
      className="relative overflow-hidden film-gradient py-20 md:py-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.2)_0%,transparent_50%)]" />

      <div className="relative mx-auto max-w-2xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-film-black/40">
            05 — Rezervasiya
          </p>
          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-film-black md:text-5xl">
            Öz hekayənizi başladaq
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="border border-film-black/15 bg-cream/60 p-10 text-center backdrop-blur-sm"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-vintage-green-dark">
                <span className="text-2xl text-vintage-green-dark">✓</span>
              </div>
              <p className="font-serif text-2xl italic text-film-black">
                Müraciətiniz qəbul edildi.
              </p>
              <p className="mt-3 text-sm text-film-black/60">
                Tezliklə sizinlə əlaqə saxlanılacaq.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-6 border border-film-black/10 bg-cream/50 p-8 backdrop-blur-sm md:p-10"
            >
              <Field label="Ad və soyad" error={errors.name}>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Adınız və soyadınız"
                  className="field-input"
                />
              </Field>

              <Field label="Telefon / WhatsApp" error={errors.phone}>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+994 XX XXX XX XX"
                  className="field-input"
                />
              </Field>

              <Field label="Çəkiliş növü" error={errors.shootType}>
                <select
                  name="shootType"
                  value={form.shootType}
                  onChange={handleChange}
                  className="field-input appearance-none"
                >
                  <option value="">Seçin...</option>
                  {SHOOT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Tarix">
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className="field-input"
                  />
                </Field>
                <Field label="Məkan">
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Bakı / Naxçıvan"
                    className="field-input"
                  />
                </Field>
              </div>

              <Field label="Qeyd">
                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Xüsusi istəkləriniz, detallar..."
                  className="field-input resize-none"
                />
              </Field>

              <button
                type="submit"
                className="w-full bg-film-black py-4 text-xs font-semibold uppercase tracking-[0.25em] text-cream transition-all hover:bg-film-charcoal"
              >
                Müraciət göndər
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .field-input {
          width: 100%;
          border-bottom: 1px solid rgba(26, 24, 21, 0.2);
          background: transparent;
          padding: 0.75rem 0;
          font-size: 0.875rem;
          color: #1a1815;
          outline: none;
          transition: border-color 0.3s;
        }
        .field-input:focus {
          border-color: rgba(26, 24, 21, 0.6);
        }
        .field-input::placeholder {
          color: rgba(26, 24, 21, 0.35);
        }
      `}</style>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-film-black/50">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs text-muted-orange">{error}</p>
      )}
    </div>
  );
}
