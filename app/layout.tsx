import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: { default: "NIO", template: "%s — NIO" },
  description: "NIO — architecture, interior and furniture design by Amin Nikookar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hanken.variable}>
      <body className="min-h-screen bg-paper text-ink">
        <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/85 backdrop-blur">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-10">
            <Link href="/" className="text-xl font-medium tracking-[0.35em]">
              NIO
            </Link>
            <nav className="text-sm text-mute">
              <Link href="/" className="hover:text-ink">
                Projects
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mx-auto max-w-[1400px] px-5 py-12 text-sm text-mute sm:px-10">
          © {new Date().getFullYear()} NIO · Amin Nikookar
        </footer>
      </body>
    </html>
  );
}
