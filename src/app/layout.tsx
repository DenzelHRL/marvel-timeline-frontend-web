import "../styles/global.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthProvider } from "@/contexts/AuthContext"; 
import "./globals.css";

export const metadata: Metadata = {
  title: "Marvel Timeline",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AuthProvider>{children}</AuthProvider>  
      </body>
    </html>
  );
}
