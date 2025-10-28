import "./globals.css";

export const metadata = {
  title: "Bertogna Takehisa Advogados",
  description: "Escritório de advocacia especializado em Direito Trabalhista, Cível e Previdenciário.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="flex flex-col min-h-screen">
        {children}
      </body>
      
    </html>
  );
}
