import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: "Stuff We Made",
  description: "Tutorials, tips, and inspiration for your next creative project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{ width: '100vw', height: '100vh', margin: '0 auto' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
