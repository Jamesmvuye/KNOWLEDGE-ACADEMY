import type { ReactNode } from "react";
import "./globals.css";

// Le vrai layout (balises <html> et <body>) est dans app/[locale]/layout.tsx,
// pour que l'attribut lang suive la langue de la page.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
