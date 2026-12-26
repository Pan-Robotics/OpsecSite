import { Blocks, Download, KeyRound, ShieldAlert } from "lucide-react";

const ITEMS = [
  {
    icon: Blocks,
    title: "Blockchain basics",
    body: "Distributed ledgers, consensus, and why decentralization matters for who controls your money.",
  },
  {
    icon: KeyRound,
    title: "Wallets and keys",
    body: "Public and private keys, seed phrases, and why \u201cnot your keys, not your crypto\u201d is the first rule.",
  },
  {
    icon: ShieldAlert,
    title: "The threats",
    body: "Phishing, SIM swaps, clipboard malware, social engineering and smart contract flaws.",
  },
];

export default function FoundationsSection() {
  return (
    <section id="foundations" className="border-t border-cyber-gray/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Security foundations</h2>
        <p className="mt-3 max-w-2xl text-lg text-gray-300">Learn these before anything else.</p>

        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <Icon className="h-6 w-6 text-cyber-gold" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 leading-relaxed text-gray-300">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="/downloads/CryptoOPSEC_Crypto_Fundamentals_Guide.pdf"
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyber-gold px-5 font-semibold text-cyber-dark transition-colors hover:bg-cyber-gold-dark"
          >
            <Download className="h-4 w-4" aria-hidden /> Core concepts guide
          </a>
          <span className="text-sm text-gray-400">PDF, 42 KB</span>
        </div>
      </div>
    </section>
  );
}
