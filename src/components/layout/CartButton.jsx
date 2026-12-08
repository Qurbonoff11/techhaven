import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      aria-label="Savat"
      onClick={() => setOpen(true)}
      className="relative"
    >
      <ShoppingCart size={20} />
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 1.8 }}
          animate={{ scale: 1 }}
          className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-brand text-[10px] font-bold text-black"
        >
          {count}
        </motion.span>
      )}
    </button>
  );
}
