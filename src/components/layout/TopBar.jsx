import { Truck, Headset } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex justify-between border-b border-line py-2 text-xs text-zinc-400">
      <span className="flex items-center gap-2">
        <Truck size={14} className="text-brand" />
        $99 dan yuqori buyurtmaga bepul yetkazish
      </span>
      <span className="flex items-center gap-2">
        <Headset size={14} className="text-brand" />
        +998 94 333 20 06
      </span>
    </div>
  );
}
