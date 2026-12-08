import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CATEGORIES } from "../../data/categories";
import SectionTitle from "../ui/SectionTitle";

export default function CategoryGrid() {
  return (
    <>
      <SectionTitle to="/catalog">KATEGORIYALAR</SectionTitle>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {CATEGORIES.map(({ name, icon: Icon }) => (
          <motion.div
            key={name}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to={`/catalog?cat=${encodeURIComponent(name)}`}
              className="flex flex-col items-center gap-2 rounded-lg border border-line bg-panel p-4 text-[11px] hover:border-brand"
            >
              <Icon size={30} strokeWidth={1.3} />
              {name}
            </Link>
          </motion.div>
        ))}
      </div>
    </>
  );
}
