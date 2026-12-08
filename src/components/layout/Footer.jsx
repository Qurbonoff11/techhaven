import { Link } from "react-router-dom";
import { NAV_LINKS } from "../../constants";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-zinc-500">
      <Logo className="text-base text-white" />
      <div className="flex gap-4">
        {NAV_LINKS.map(([to, label]) => (
          <Link key={to} to={to} className="hover:text-brand">
            {label}
          </Link>
        ))}
      </div>
      <span>© 2026 TechHaven</span>
    </footer>
  );
}
