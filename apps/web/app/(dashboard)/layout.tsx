import type { ReactNode } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { WorkspaceProvider } from "@/features/workspace/provider";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <WorkspaceProvider>
      <DashboardShell>{children}</DashboardShell>
    </WorkspaceProvider>
  );
}
