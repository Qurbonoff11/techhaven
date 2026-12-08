import { Link } from "react-router-dom";

export default function Logo({ className = "text-xl" }) {
  return (
    <Link to="/" className={`font-display font-bold ${className}`}>
      <span className="text-brand">TH</span> TECHHAVEN
    </Link>
  );
}
