import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { TopBar } from "@/components/layout/TopBar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div id="progress" />
      <TopBar />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
