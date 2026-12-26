import { Download, FileText, Globe, HardDrive, Mail, MessageSquareWarning, MonitorOff, ShieldAlert, TriangleAlert, X } from "lucide-react";
import exchangingimg from "../../../attached_assets/images/wmremove-transformed.png";
import wallet from "../../../attached_assets/images/wallet.png";
import bitcoin from "../../../attached_assets/images/bitcoin.png";

function StepHeading({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <h3 className="flex items-baseline gap-3 text-2xl font-semibold text-white">
      <span className="text-cyber-gold">{n}</span>
      {children}
    </h3>
  );
}

function GuideLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      download
      className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyber-gold px-5 font-semibold text-cyber-dark transition-colors hover:bg-cyber-gold-dark"
    >
      <Download className="h-4 w-4" aria-hidden /> {children}
    </a>
  );
}

export default function JourneySection() {
  return (
    <section id="journey" className="border-t border-cyber-gray/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Your security journey</h2>
        <p className="mt-3 max-w-2xl text-lg text-gray-300">Four steps, from a first exchange account to keys kept offline.</p>

        <div className="mt-14 space-y-20">
          {/* 1: exchanges */}
          <div className="grid items-center gap-12 md:grid-cols-2">
            <img src={exchangingimg} loading="lazy" alt="Coins leaving an exchange: custody you do not control" className="mx-auto w-[80%]" />
            <div>
              <StepHeading n={1}>Understand exchange risk</StepHeading>
              <div className="mt-5 flex gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-200">
                <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-label="Warning" role="img" />
                <p>
                  <strong className="text-white">Coins left on an exchange are not yours.</strong> FTX, Mt. Gox and many
                  others failed and took customer funds with them.
                </p>
              </div>
              <ul className="mt-5 space-y-2.5 text-gray-300">
                {["Exchange hacks cost users billions every year", "Regulators can freeze your funds", "You do not hold the private keys"].map((t) => (
                  <li key={t} className="flex gap-3"><X className="mt-1 h-4 w-4 shrink-0 text-red-400" aria-hidden />{t}</li>
                ))}
              </ul>
              <GuideLink href="/downloads/CryptoOPSEC_Crypto_Exchange_Security_Checklist.pdf">Exchange audit checklist</GuideLink>
            </div>
          </div>

          {/* 2: hot wallets */}
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <StepHeading n={2}>Set up a hot wallet properly</StepHeading>
              <p className="mt-5 leading-relaxed text-gray-300">
                A hot wallet gives you your own keys while staying online. It suits daily use and DeFi, but only if it is set
                up with care.
              </p>
              <dl className="mt-5 space-y-3">
                <div><dt className="font-semibold text-white">Common wallets</dt><dd className="text-gray-300">MetaMask, Trust Wallet, Phantom</dd></div>
                <div><dt className="font-semibold text-white">Essentials</dt><dd className="text-gray-300">Hardware 2FA, a password manager, a seed phrase backup</dd></div>
              </dl>
              <p className="mt-5 border-l-2 border-cyber-gold pl-4 text-gray-200">
                Never store a seed phrase digitally. Keep a physical backup only.
              </p>
              <GuideLink href="/downloads/CryptoOPSEC_Hot_Wallet_Guide.pdf">Hot wallet setup guide</GuideLink>
            </div>
            <img src={wallet} alt="A phone with a mobile wallet app open" loading="lazy" className="order-1 w-full md:order-2" />
          </div>

          {/* 3: cold storage */}
          <div className="grid items-center gap-12 md:grid-cols-2">
            <img src={bitcoin} loading="lazy" alt="Bitcoin coins kept offline" className="mx-auto w-[90%]" />
            <div>
              <StepHeading n={3}>Move long-term holdings to cold storage</StepHeading>
              <p className="mt-5 leading-relaxed text-gray-300">
                Cold storage keeps private keys fully offline. It is the safest place for anything you plan to hold.
              </p>
              <ul className="mt-6 grid gap-5 sm:grid-cols-3">
                {[
                  [HardDrive, "Hardware wallets", "Ledger, Trezor"],
                  [FileText, "Paper wallets", "Generated offline"],
                  [MonitorOff, "Air-gapped", "A device never online"],
                ].map(([Icon, t, s]) => {
                  const I = Icon as typeof HardDrive;
                  return (
                    <li key={t as string}>
                      <I className="h-6 w-6 text-cyber-gold" strokeWidth={1.75} aria-hidden />
                      <div className="mt-2 font-semibold text-white">{t as string}</div>
                      <div className="text-sm text-gray-400">{s as string}</div>
                    </li>
                  );
                })}
              </ul>
              <GuideLink href="/downloads/CryptoOPSEC_Cold_Wallet_Guide.pdf">Cold storage setup guide</GuideLink>
            </div>
          </div>

          {/* 4: scams */}
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <StepHeading n={4}>Spot scams and social engineering</StepHeading>
              <p className="mt-5 leading-relaxed text-gray-300">
                Most losses start with a person being tricked, not a protocol being broken. These are the channels scams
                arrive through.
              </p>
              <GuideLink href="/downloads/CryptoOPSEC_Crypto_Scam_Cheat_Sheet.pdf">Scam cheat sheet</GuideLink>
            </div>
            <ul className="divide-y divide-cyber-gray/70 border-y border-cyber-gray/70">
              {[
                [Mail, "Email phishing", "Fake exchange notices and wallet \u201csecurity alerts\u201d"],
                [MessageSquareWarning, "Discord and Telegram", "Fake moderators offering support in DMs"],
                [Globe, "Fake apps and sites", "Copycat sites and malicious contracts"],
                [ShieldAlert, "Approval prompts", "Signatures that hand a drainer your tokens"],
              ].map(([Icon, t, s]) => {
                const I = Icon as typeof Mail;
                return (
                  <li key={t as string} className="flex gap-4 py-4">
                    <I className="mt-0.5 h-5 w-5 shrink-0 text-red-400" strokeWidth={1.75} aria-hidden />
                    <div>
                      <div className="font-semibold text-white">{t as string}</div>
                      <div className="text-sm text-gray-400">{s as string}</div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
