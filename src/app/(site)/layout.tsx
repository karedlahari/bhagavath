import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/**
 * (site) group layout — wraps all public-facing pages with the
 * site Header and Footer. Admin routes are in a separate group
 * and do NOT inherit this layout.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] btn-primary text-xs py-2 px-4"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>

      <Footer />
    </>
  );
}
