import {
  Boxes,
  Gift,
  Hammer,
  PanelsTopLeft,
  Signpost,
  Waves,
  Wrench,
} from "lucide-react";
import type { ServiceIconId } from "@/types/service";

const icons = {
  display: Boxes,
  signage: Signpost,
  exhibition: PanelsTopLeft,
  bending: Waves,
  joinery: Hammer,
  promotional: Gift,
  maintenance: Wrench,
} satisfies Record<ServiceIconId, typeof Boxes>;

export function ServiceIcon({ id }: { id: ServiceIconId }) {
  const Icon = icons[id];
  return <Icon aria-hidden="true" className="size-6" strokeWidth={1.6} />;
}
