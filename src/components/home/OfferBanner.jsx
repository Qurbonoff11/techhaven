import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import useCountdown from "../../hooks/useCountdown";
import { OFFER_SECONDS } from "../../constants";

function CountdownBox({ value, label }) {
  return (
    <div className="w-16 rounded-md border border-line bg-bg py-2 text-center">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          className="font-display text-xl"
        >
          {String(value).padStart(2, "0")}
        </motion.div>
      </AnimatePresence>
      <div className="text-[9px] text-zinc-500">{label}</div>
    </div>
  );
}

export default function OfferBanner() {
  const parts = useCountdown(OFFER_SECONDS);
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="mt-10 rounded-xl border border-line bg-gradient-to-r from-panel to-[#2a1405] p-8"
    >
      <div className="text-xs text-brand">CHEKLANGAN TAKLIF</div>
      <div className="font-display text-3xl font-bold">
        30% GACHA <span className="text-brand">CHEGIRMA</span>
      </div>
      <div className="mt-5 flex gap-3">
        {parts.map((p) => (
          <CountdownBox key={p.label} {...p} />
        ))}
      </div>
      <Link to="/deals" className="btn mt-5 inline-flex items-center gap-2">
        Chegirmalarni ko'rish <ArrowRight size={16} />
      </Link>
    </motion.section>
  );
}
