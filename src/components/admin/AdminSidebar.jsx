import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Store, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Logo from "../layout/Logo";
import { ADMIN_TABS } from "./tabs";

export default function AdminSidebar({ tab, onChange }) {
  const { signOut } = useAuth();
  return (
    <aside className="w-14 shrink-0 border-r border-line bg-panel p-2 sm:w-56 sm:p-4">
      <div className="mb-8 hidden sm:block">
        <Logo className="text-lg" />
      </div>
      {ADMIN_TABS.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          aria-label={label}
          className="relative mb-1 flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm"
        >
          {tab === key && (
            <motion.span
              layoutId="admin-tab"
              className="absolute inset-0 rounded-md bg-brand/15 ring-1 ring-brand/40"
            />
          )}
          <Icon
            size={16}
            className={`relative ${tab === key ? "text-brand" : ""}`}
          />
          <span className="relative hidden sm:inline">{label}</span>
        </button>
      ))}
      <Link
        to="/"
        aria-label="Do'konga qaytish"
        className="mt-6 flex items-center gap-3 px-3 text-sm text-zinc-400 hover:text-brand"
      >
        <Store size={16} />
        <span className="hidden sm:inline">Do'konga qaytish</span>
      </Link>
      <button
        onClick={signOut}
        aria-label="Chiqish"
        className="mt-4 flex items-center gap-3 px-3 text-sm text-zinc-400 hover:text-brand"
      >
        <LogOut size={16} />
        <span className="hidden sm:inline">Chiqish</span>
      </button>
    </aside>
  );
}
