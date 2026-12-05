import Script from "next/script";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/globals.css";

export const metadata: Metadata = {
  icons: [{ url: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/favicon.ico" }],
  title: "GIRA · Delivery nocturno",
  description: "Explorá los combos de la demo de GIRA.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR">
      <body>
        <div id="app">{children}</div>
        <Script src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/workspace-navigation.js"} />
      </body>
    </html>
  );
}
