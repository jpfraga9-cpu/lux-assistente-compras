import "./globals.css";
import LuxWidget from "../components/LuxWidget";

export const metadata = {
  title: "Loja Fake",
  description: "Loja fake para testar a Lux",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>
        {children}
        <LuxWidget />
      </body>
    </html>
  );
}
