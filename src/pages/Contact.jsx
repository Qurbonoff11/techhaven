import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";

const INFO = [
  [Phone, "+998 90 123 45 67"],
  [MapPin, "Toshkent, Chilonzor 7"],
  [Clock, "Har kuni 09:00 — 21:00"],
];

function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", msg: "" });
  if (sent)
    return (
      <p className="py-10 text-center text-sm">
        Xabaringiz yuborildi. Tez orada javob beramiz.
      </p>
    );
  return (
    <div className="space-y-3">
      <input
        className="input"
        placeholder="Ismingiz"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <textarea
        rows={5}
        className="input"
        placeholder="Xabaringiz"
        value={form.msg}
        onChange={(e) => setForm({ ...form, msg: e.target.value })}
      />
      <button
        className="btn w-full"
        onClick={() => form.name && form.msg && setSent(true)}
      >
        Yuborish
      </button>
    </div>
  );
}

export default function Contact() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <h1 className="font-display text-2xl">Aloqa</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Kompyuter yig'ish yoki mahsulot tanlashda yordam kerakmi? Yozing.
        </p>
        <div className="mt-6 space-y-4 text-sm">
          {INFO.map(([Icon, text], i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-center gap-3"
            >
              <Icon size={18} className="text-brand" />
              {text}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-line bg-panel p-6">
        <ContactForm />
      </div>
    </div>
  );
}
