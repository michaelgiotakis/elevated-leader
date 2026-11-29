import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Main-site chrome. The diagnostic lives outside this group with its own frame.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
