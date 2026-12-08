import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import CheckoutForm from "./CheckoutForm";

export default function CartDrawer() {
  const { open, setOpen, lines, total } = useCart();
  const [done, setDone] = useState(false);
  const close = () => {
    setOpen(false);
    setDone(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-black/60"
          />
          <motion.aside
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: "spring", damping: 28 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-line bg-panel p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display">Savat</h2>
              <button aria-label="Yopish" onClick={close}>
                <X />
              </button>
            </div>
            {done ? (
              <p className="mt-10 text-center text-sm text-zinc-300">
                Buyurtma qabul qilindi. Tez orada siz bilan bog'lanamiz.
              </p>
            ) : !lines.length ? (
              <p className="mt-10 text-center text-sm text-zinc-500">
                Savat bo'sh. Mahsulot qo'shing.
              </p>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-auto">
                  {lines.map((l) => (
                    <CartItem key={l.id} line={l} />
                  ))}
                </ul>
                <CheckoutForm
                  total={total}
                  onDone={() => setDone(true)}
                  onNavigate={close}
                />
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
