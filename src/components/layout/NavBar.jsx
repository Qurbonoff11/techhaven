import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../../constants";

export default function NavBar() {
  return (
    <nav className="order-last flex w-full gap-6 overflow-x-auto text-sm md:order-0 md:w-auto">
      {NAV_LINKS.map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            `shrink-0 pb-1 ${isActive ? "border-b-2 border-brand" : "text-zinc-300 hover:text-brand"}`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
