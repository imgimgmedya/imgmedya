"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HiCheck, HiArrowRight, HiArrowLeft } from "react-icons/hi2";
import { SERVICES } from "@/lib/constants";

const BUDGETS = ["50K - 150K ₺", "150K - 400K ₺", "400K - 1M ₺", "1M ₺+"];
const TIMING = ["1 ay içinde", "1-3 ay", "3-6 ay", "Henüz belirsiz"];

export default function QuotePage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    services: [] as string[],
    budget: "",
    timing: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (slug: string) => {
    setData((d) => ({
      ...d,
      services: d.services.includes(slug)
        ? d.services.filter((s) => s !== slug)
        : [...d.services, slug],
    }));
  };

  const next = () => setStep((s) => Math.min(s + 1, 3));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Resend / API entegrasyonu
    console.log("Quote submitted:", data);
    setSubmitted(true);
  };

  const canNext =
    (step === 0 && data.services.length > 0) ||
    (step === 1 && data.budget && data.timing) ||
    step === 2;

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground"
        >
          <HiCheck size={40} />
        </motion.div>
        <h1 className="mt-8 font-display text-4xl font-semibold md:text-5xl">
          Teşekkürler!
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Talebiniz bize ulaştı. 24 saat içinde sizinle iletişime geçeceğiz.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Teklif Al
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
          Projenizi tanıyalım.
        </h1>
      </div>

      {/* Progress */}
      <div className="mb-12 flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-accent" : "bg-muted"
            }`}
          />
        ))}
      </div>

      <form onSubmit={submit}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-display text-2xl font-semibold">
                Hangi hizmet(ler)i düşünüyorsunuz?
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Birden fazla seçim yapabilirsiniz.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {SERVICES.map((s) => {
                  const active = data.services.includes(s.slug);
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => toggleService(s.slug)}
                      className={`flex items-start gap-3 rounded-2xl border p-5 text-left transition-all ${
                        active
                          ? "border-accent bg-accent/10"
                          : "border-border bg-muted/20 hover:border-foreground/40"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                          active
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border"
                        }`}
                      >
                        {active && <HiCheck size={12} />}
                      </span>
                      <div>
                        <div className="font-display font-semibold">
                          {s.title}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {s.short}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-display text-2xl font-semibold">
                Bütçe ve zamanlama
              </h2>

              <div className="mt-8">
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Bütçe Aralığı
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {BUDGETS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setData((d) => ({ ...d, budget: b }))}
                      className={`rounded-full border px-5 py-3 text-sm transition-all ${
                        data.budget === b
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Başlangıç Zamanı
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {TIMING.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setData((d) => ({ ...d, timing: t }))}
                      className={`rounded-full border px-5 py-3 text-sm transition-all ${
                        data.timing === t
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-display text-2xl font-semibold">
                İletişim bilgileriniz
              </h2>
              <div className="mt-8 grid gap-4">
                <Field
                  label="Ad Soyad"
                  required
                  value={data.name}
                  onChange={(v) => setData({ ...data, name: v })}
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="E-posta"
                    type="email"
                    required
                    value={data.email}
                    onChange={(v) => setData({ ...data, email: v })}
                  />
                  <Field
                    label="Telefon"
                    type="tel"
                    value={data.phone}
                    onChange={(v) => setData({ ...data, phone: v })}
                  />
                </div>
                <Field
                  label="Şirket / Marka"
                  value={data.company}
                  onChange={(v) => setData({ ...data, company: v })}
                />
                <div>
                  <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Projeniz hakkında kısa not
                  </label>
                  <textarea
                    value={data.message}
                    onChange={(e) =>
                      setData({ ...data, message: e.target.value })
                    }
                    rows={4}
                    className="mt-2 w-full rounded-2xl border border-border bg-muted/30 px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                    placeholder="Hedef kitle, ana mesaj, referans işler..."
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigasyon */}
        <div className="mt-12 flex items-center justify-between">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
          >
            <HiArrowLeft />
            Geri
          </button>
          {step < 2 ? (
            <button
              type="button"
              onClick={next}
              disabled={!canNext}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-105 disabled:scale-100 disabled:opacity-40"
            >
              Devam
              <HiArrowRight />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-105"
            >
              Gönder
              <HiArrowRight />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-full border border-border bg-muted/30 px-5 py-3 text-sm text-foreground outline-none focus:border-accent"
      />
    </div>
  );
}
