import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "React & Next.js",
  description: "Laboratório 9 de Interfaces Web",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const date = new Date();

  return (
    <html lang="pt">
      <body className="flex min-h-screen flex-col items-center gap-4 p-5 md:p-20">
        <header className="flex flex-col items-center">
          <h1>React & Next.js</h1>
          <nav className="flex flex-wrap justify-center gap-4">
            <Link href="/">Intro</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/caracteristicas">Características</Link>
            <Link href="/tecnologias">Tecnologias</Link>
          </nav>
        </header>

        <main className="min-h-[70vh] w-full max-w-2xl rounded-2xl bg-blue-200 p-5">
          {children}
        </main>

        <footer>{date.getFullYear()}</footer>
      </body>
    </html>
  );
}
