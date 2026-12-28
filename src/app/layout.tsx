import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ShoppingListProvider } from "@/components/shopping-list-provider";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "ObraSearch — materiais de construção em Ilha Solteira e região",
  description: "Compare preços de materiais de construção em Ilha Solteira, Araçatuba e Andradina. Consulte ofertas com nome da loja, cidade e data de atualização.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body data-ui-version="editorial-v1"><ShoppingListProvider>{children}<Footer /></ShoppingListProvider></body>
    </html>
  );
}
