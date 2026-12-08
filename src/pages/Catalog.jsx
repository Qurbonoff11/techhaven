import { CATEGORIES } from "../data/categories";
import { PAGE_TITLES, SORT_OPTIONS } from "../constants";
import useCatalogFilters from "../hooks/useCatalogFilters";
import ProductGrid from "../components/product/ProductGrid";
import Select from "../components/ui/Select";

function CategoryChips({ active, onSelect }) {
  return (
    <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
      {["", ...CATEGORIES.map((c) => c.name)].map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`shrink-0 rounded-full border px-4 py-1.5 text-xs ${active === name ? "border-brand bg-brand/15 text-brand" : "border-line text-zinc-300 hover:border-brand"}`}
        >
          {name || "Hammasi"}
        </button>
      ))}
    </div>
  );
}

export default function Catalog({ mode }) {
  const { list, rawQuery, cat, sort, setParam } = useCatalogFilters(mode);
  return (
    <>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl">{PAGE_TITLES[mode]}</h1>
          <p className="text-sm text-zinc-500">
            {rawQuery && `"${rawQuery}" bo'yicha `}
            {list.length} ta mahsulot
          </p>
        </div>
        <Select
          className="w-48"
          label="Saralash"
          value={sort}
          onChange={(v) => setParam("sort", v)}
          options={SORT_OPTIONS}
        />
      </div>
      <CategoryChips active={cat} onSelect={(v) => setParam("cat", v)} />
      <ProductGrid
        products={list}
        emptyText="Hech narsa topilmadi. Boshqa so'z yoki kategoriya sinab ko'ring."
      />
    </>
  );
}
