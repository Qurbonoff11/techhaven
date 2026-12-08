import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function SearchBox() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const inputRef = useRef(null);
  const onCatalog = pathname === "/catalog";
  const value = onCatalog ? (new URLSearchParams(search).get("q") ?? "") : "";

  // "/" bosilsa qidiruvga fokus
  useEffect(() => {
    const onKey = (e) => {
      if (
        e.key !== "/" ||
        /input|textarea/i.test(document.activeElement?.tagName)
      )
        return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onChange = (e) => {
    const params = new URLSearchParams(onCatalog ? search : "");
    e.target.value ? params.set("q", e.target.value) : params.delete("q");
    navigate(
      { pathname: "/catalog", search: params.toString() },
      { replace: onCatalog },
    );
  };
  return (
    <div className="relative">
      <Search
        size={14}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
      />
      <input
        ref={inputRef}
        aria-label="Qidirish"
        value={value}
        onChange={onChange}
        placeholder="Qidirish...  ( / )"
        className="input w-36 pl-8 sm:w-52"
      />
    </div>
  );
}
