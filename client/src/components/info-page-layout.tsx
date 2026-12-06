import type { ReactNode } from "react";
import CryptoTicker from "@/components/crypto-ticker";
import Footer from "@/components/footer";
import Header from "@/components/header";

export default function InfoPageLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-inter overflow-x-hidden">
      <CryptoTicker />
      <Header />
      <main className="px-6 pt-40 pb-20">
        <article className="mx-auto max-w-4xl space-y-8">
          <header className="space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">The Portal</p>
            <h1 className="font-orbitron text-3xl md:text-5xl font-bold text-white">{title}</h1>
            <p className="max-w-3xl text-gray-300 leading-relaxed">{description}</p>
          </header>
          <div className="space-y-6 text-gray-200 leading-relaxed">{children}</div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
