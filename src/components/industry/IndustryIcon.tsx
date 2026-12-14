import { HeartPulse, UtensilsCrossed } from "lucide-react";
import type { Industry } from "@/data/industries";

export default function IndustryIcon({ icon, className }: { icon: Industry["icon"]; className?: string }) {
  return icon === "health" ? <HeartPulse className={className} /> : <UtensilsCrossed className={className} />;
}
