import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ShoppingListProvider } from "@/components/shopping-list-provider";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "ObraSearch — materiais de construção em Ilha Solteira e região",
  description: "Compare preços de materiais de construção em Ilha Solteira, Araçatuba e Andradina. Consulte ofertas com nome da loja, cidade e data de atualização.",
  icons: {
    icon: "/obrasearch-icone-512.PNG",
    shortcut: "/obrasearch-icone-512.PNG",
    apple: "/obrasearch-icone-512.PNG",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#17191c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body data-ui-version="editorial-v2"><ShoppingListProvider>{children}<Footer /></ShoppingListProvider></body>
    </html>
  );
}
