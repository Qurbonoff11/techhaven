import {
  Cpu,
  CircuitBoard,
  MemoryStick,
  HardDrive,
  Monitor,
  Fan,
  Keyboard,
  Computer,
} from "lucide-react";

const ICONS = {
  Computer,
  Cpu,
  CircuitBoard,
  MemoryStick,
  HardDrive,
  Monitor,
  Fan,
  Keyboard,
};

export const CATEGORIES = [
  { name: "Gaming PC", icon: Computer },
  { name: "Protsessor", icon: Cpu },
  { name: "Videokarta", icon: CircuitBoard },
  { name: "RAM", icon: MemoryStick },
  { name: "SSD / HDD", icon: HardDrive },
  { name: "Monitor", icon: Monitor },
  { name: "Sovutish", icon: Fan },
  { name: "Periferiya", icon: Keyboard },
];
export const categoryIcon = (name) =>
  CATEGORIES.find((c) => c.name === name)?.icon ?? ICONS.Cpu;
