import { motion } from "framer-motion";
import { TESTIMONIALS } from "../../constants";
import Stars from "../product/Stars";
import SectionTitle from "../ui/SectionTitle";

export default function Testimonials() {
  return (
    <>
      <SectionTitle>MIJOZLAR FIKRI</SectionTitle>
      <div className="grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map(([name, text], i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-lg border border-line bg-panel p-5"
          >
            <Stars value={5} />
            <p className="mt-2 text-sm text-zinc-300">{text}</p>
            <div className="mt-3 text-xs text-zinc-500">
              {name} · Tasdiqlangan xaridor
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
