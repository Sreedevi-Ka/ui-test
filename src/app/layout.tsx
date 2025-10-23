import "./globals.scss";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smarter Solutions — AI",
  description: "Smarter Solutions Powered by AI — Next.js + GSAP UI test",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
