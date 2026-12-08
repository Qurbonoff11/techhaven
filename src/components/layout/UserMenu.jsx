import { Link } from "react-router-dom";
import { User, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function UserMenu() {
  const { user, signOut } = useAuth();
  if (!user)
    return (
      <Link
        to="/signin"
        className="flex items-center gap-1 text-sm hover:text-brand"
      >
        <User size={18} />
        Kirish
      </Link>
    );
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="hidden text-zinc-400 sm:inline">{user.name}</span>
      {user.role === "admin" && (
        <Link to="/admin" className="text-brand">
          Admin
        </Link>
      )}
      <button aria-label="Chiqish" onClick={signOut}>
        <LogOut size={17} />
      </button>
    </div>
  );
}
