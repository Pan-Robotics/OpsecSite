import { Download } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="border-b border-cyber-gray/60 pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="max-w-3xl text-[2.4rem] font-semibold leading-[1.08] text-white sm:text-6xl">
          Secure your crypto life.<span className="block text-cyber-gold">Start here.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
          Step-by-step guides and checklists for exchanges, hot wallets, cold storage and scams, so you
          don&apos;t lose what you hold. Free to read and download.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#journey"
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-cyber-gold px-6 font-semibold text-cyber-dark transition-colors hover:bg-cyber-gold-dark"
          >
            Start the security journey
          </a>
          <a
            href="/downloads/CryptoOPSEC_Crypto_Security_Checklist.pdf"
            download
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-cyber-gold/50 px-6 font-semibold text-cyber-gold transition-colors hover:border-cyber-gold hover:bg-cyber-gold/10"
          >
            <Download className="h-4 w-4" aria-hidden /> Download the security checklist
          </a>
        </div>
      </div>
    </section>
  );
}
