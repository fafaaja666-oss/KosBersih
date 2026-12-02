import { DemoBanner } from "@/components/shared/demo-banner";
import EmployeeShell from "./employee-shell";
export const dynamic = "force-dynamic";
export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return <><DemoBanner /><EmployeeShell>{children}</EmployeeShell></>;
}
