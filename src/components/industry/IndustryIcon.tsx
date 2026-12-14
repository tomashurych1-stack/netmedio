import { Car, HeartPulse, ShoppingCart, Sofa, Store, UtensilsCrossed } from "lucide-react";
import type { Industry } from "@/data/industries";

const ICONS = { health: HeartPulse, food: UtensilsCrossed, shop: ShoppingCart, home: Sofa, car: Car, local: Store } as const;

export default function IndustryIcon({ icon, className }: { icon: Industry["icon"]; className?: string }) {
  const I = ICONS[icon];
  return <I className={className} />;
}
