import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Vitória Inácia | Desenvolvedora Backend",
  description: "Portfólio de Vitória Inácia — Desenvolvedora Backend Java & Spring Boot.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Cursor />
        <div style={{
          position:"fixed", left:0, top:"15%", height:"70%", width:"2px",
          background:"linear-gradient(to bottom, transparent, #7c3aed 40%, #a78bfa 60%, transparent)",
          borderRadius:"1px", zIndex:40,
        }} />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
