import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DemoBanner } from "@/components/shared/demo-banner";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <><DemoBanner /><Navbar />{children}<Footer /></>;
}
