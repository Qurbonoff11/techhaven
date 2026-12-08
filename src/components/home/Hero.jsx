import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Truck,
  Headset,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  Cpu,
  MemoryStick,
  Monitor,
  Fan,
} from "lucide-react";

const FEATURES = [
  [ShieldCheck, "Kafolat"],
  [Truck, "Tez yetkazish"],
  [RefreshCw, "Qaytarish"],
  [Headset, "24/7 yordam"],
];
const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.6 },
  }),
};
const float = (extra, dy) => ({
  animate: { y: [0, dy, 0] },
  transition: { repeat: Infinity, duration: 4 + extra, ease: "easeInOut" },
});
const R = (props) => (
  <motion.div initial="hidden" animate="show" variants={reveal} {...props} />
);

function HeroArt() {
  return (
    <div className="relative mx-auto h-72 w-full max-w-sm">
      <motion.div
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute inset-x-6 bottom-4 h-10 rounded-[50%] bg-brand/40 blur-2xl"
      />
      <motion.div
        {...float(0, -14)}
        className="absolute left-1/2 top-4 -translate-x-1/2 text-zinc-200"
      >
        <Cpu size={140} strokeWidth={0.8} />
      </motion.div>
      <motion.div
        {...float(1, 12)}
        className="absolute left-0 top-24 text-brand"
      >
        <Monitor size={64} strokeWidth={1} />
      </motion.div>
      <motion.div
        {...float(0.5, -10)}
        className="absolute right-0 top-28 text-zinc-300"
      >
        <MemoryStick size={60} strokeWidth={1} />
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        className="absolute bottom-10 left-1/2 text-brand"
      >
        <Fan size={48} strokeWidth={1} />
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="grid items-center gap-6 overflow-hidden rounded-xl border border-line bg-gradient-to-br from-[#16161a] to-bg p-8 md:grid-cols-2 md:p-12">
      <div>
        <R custom={0}>
          <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
            KOMPYUTERINGIZNI
            <br />
            <span className="text-brand">YANGILANG</span>
          </h1>
        </R>
        <R custom={1}>
          <p className="mt-4 max-w-sm text-sm text-zinc-400">
            Protsessor, videokarta, RAM va tayyor Gaming PC lar. Original
            mahsulot, kafolat va tez yetkazish.
          </p>
        </R>
        <R
          custom={2}
          className="mt-5 flex flex-wrap gap-5 text-[11px] text-zinc-300"
        >
          {FEATURES.map(([Icon, text]) => (
            <span key={text} className="flex items-center gap-1.5">
              <Icon size={18} className="text-brand" />
              {text}
            </span>
          ))}
        </R>
        <R custom={3} className="mt-6">
          <Link to="/catalog" className="btn inline-flex items-center gap-2">
            Xarid qilish <ArrowRight size={16} />
          </Link>
        </R>
      </div>
      <HeroArt />
    </section>
  );
}
