import { Globe, HardDrive, Lock, Monitor, Shield } from "lucide-react";

type Item = [string, string, string?];
const GROUPS: { icon: typeof Lock; title: string; items: Item[] }[] = [
  { icon: Lock, title: "Password managers", items: [["Bitwarden", "https://bitwarden.com", "open source"], ["1Password", "https://1password.com"], ["KeePass", "https://keepass.info", "stored locally"]] },
  { icon: Shield, title: "Two-factor apps", items: [["Authy", "https://authy.com"], ["Google Authenticator", "https://support.google.com/accounts/answer/1066447"], ["YubiKey", "https://www.yubico.com", "hardware key"]] },
  { icon: Globe, title: "VPNs", items: [["ProtonVPN", "https://protonvpn.com"], ["Mullvad", "https://mullvad.net"], ["NordVPN", "https://nordvpn.com"]] },
  { icon: Monitor, title: "Secure operating systems", items: [["Qubes OS", "https://www.qubes-os.org"], ["Tails", "https://tails.net"], ["GrapheneOS", "https://grapheneos.org", "mobile"]] },
  { icon: HardDrive, title: "Hardware wallets", items: [["Ledger Nano S/X", "https://www.ledger.com"], ["Trezor Model T", "https://trezor.io"], ["Coldcard", "https://coldcard.com"]] },
];

export default function ToolkitSection() {
  return (
    <section id="toolkit" className="border-t border-cyber-gray/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Security toolkit</h2>
        <p className="mt-3 max-w-2xl text-lg text-gray-300">Tools and services worth setting up first.</p>

        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map(({ icon: Icon, title, items }) => (
            <div key={title}>
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-cyber-gold" strokeWidth={1.75} aria-hidden />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
              </div>
              <ul className="mt-3 divide-y divide-cyber-gray/70 border-t border-cyber-gray/70">
                {items.map(([name, href, note]) => (
                  <li key={name} className="flex items-baseline justify-between gap-3 py-2.5">
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyber-gold transition-colors hover:text-white">{name}</a>
                    {note && <span className="text-sm text-gray-400">{note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
