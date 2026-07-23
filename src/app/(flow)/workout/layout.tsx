import type { ReactNode } from "react";
import { FlowShell } from "@/components/app-shell";

export default function WorkoutLayout({ children }: { children: ReactNode }) {
  return <FlowShell title="Режим тренировки">{children}</FlowShell>;
}
