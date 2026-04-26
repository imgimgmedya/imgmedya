"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { HiCheck } from "react-icons/hi2";

export default function WeddingContact() {
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState({
    bride: "",
    groom: "",
    email: "",
    phone: "",
    date: "",
    venue: "",
    package: "",
    message: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Wedding inquiry:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-wedding-accent text-white"
        >
          <HiCheck size={40} />
        </motion.div>
        <h1 className="mt-8 font-display text-4xl italic font-medium md:text-5xl">
          Tebrikler!
        </h1>
        <p className="mt-4 text-lg text-wedding-muted-foreground">
          Talebiniz bize ulaştı. En kısa sürede size dönüş yapacağız.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <div className="text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
          İletişim
        </span>
        <h1 className="mt-4 font-display text-5xl italic font-medium leading-tight md:text-6xl">
          Hikayenizi
          <br />
          birlikte yazalım.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-wedding-muted-foreground">
          Düğününüzün detaylarını paylaşın, ücretsiz keşif görüşmesinde tüm
          sorularınızı yanıtlayalım.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="mt-16 rounded-3xl border border-wedding-border bg-wedding-background p-8 shadow-xl md:p-10"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Gelin Adı"
            value={data.bride}
            onChange={(v) => setData({ ...data, bride: v })}
            required
          />
          <Field
            label="Damat Adı"
            value={data.groom}
            onChange={(v) => setData({ ...data, groom: v })}
            required
          />
          <Field
            label="E-posta"
            type="email"
            value={data.email}
            onChange={(v) => setData({ ...data, email: v })}
            required
          />
          <Field
            label="Telefon"
            type="tel"
            value={data.phone}
            onChange={(v) => setData({ ...data, phone: v })}
            required
          />
          <Field
            label="Düğün Tarihi"
            type="date"
            value={data.date}
            onChange={(v) => setData({ ...data, date: v })}
          />
          <Field
            label="Mekan / Şehir"
            value={data.venue}
            onChange={(v) => setData({ ...data, venue: v })}
          />
        </div>

        <div className="mt-5">
          <label className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
            İlgilendiğiniz Paket
          </label>
          <select
            value={data.package}
            onChange={(e) => setData({ ...data, package: e.target.value })}
            className="mt-2 w-full rounded-full border border-wedding-border bg-wedding-muted/40 px-5 py-3 text-sm text-wedding-foreground outline-none focus:border-wedding-accent"
          >
            <option value="">Seçiniz</option>
            <option>Klasik</option>
            <option>Sinematik</option>
            <option>Belgesel</option>
            <option>Henüz emin değilim</option>
          </select>
        </div>

        <div className="mt-5">
          <label className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
            Notunuz
          </label>
          <textarea
            value={data.message}
            onChange={(e) => setData({ ...data, message: e.target.value })}
            rows={4}
            className="mt-2 w-full rounded-2xl border border-wedding-border bg-wedding-muted/40 px-4 py-3 text-sm text-wedding-foreground outline-none focus:border-wedding-accent"
            placeholder="Düğününüzü özel kılan detaylar..."
          />
        </div>

        <button
          type="submit"
          className="mt-8 w-full rounded-full bg-wedding-accent py-4 text-sm font-medium text-white transition-transform hover:scale-[1.01]"
        >
          Bilgileri Gönder
        </button>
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
      <label className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
        {label}
        {required && <span className="text-wedding-accent"> *</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-full border border-wedding-border bg-wedding-muted/40 px-5 py-3 text-sm text-wedding-foreground outline-none focus:border-wedding-accent"
      />
    </div>
  );
}
