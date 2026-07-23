import type { ReactNode } from "react";
import { FlowShell } from "@/components/app-shell";

export default function CheckInLayout({ children }: { children: ReactNode }) {
  return <FlowShell title="Проверка состояния">{children}</FlowShell>;
}
