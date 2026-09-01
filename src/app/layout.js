import "./globals.css";

export const metadata = {
  title: "Sebo do Caio",
  description: "Livros da minha estante procurando uma casa nova.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}