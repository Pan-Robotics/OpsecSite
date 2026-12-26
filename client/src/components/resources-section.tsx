import { Download } from "lucide-react";
import { SiTelegram, SiX } from "react-icons/si";
import { GUIDES, guideHref } from "@/lib/guides";

export default function ResourcesSection() {
  return (
    <section id="resources" className="border-t border-cyber-gray/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Guides</h2>
        <p className="mt-3 max-w-2xl text-lg text-gray-300">Every guide and checklist as a PDF, in reading order.</p>

        <ul className="mt-8 divide-y divide-cyber-gray/70 border-y border-cyber-gray/70">
          {GUIDES.map((g) => (
            <li key={g.file}>
              <a href={guideHref(g)} download className="group grid gap-1 py-4 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="text-sm text-gray-400">{g.step ?? "Reference"}</span>
                <span>
                  <span className="font-semibold text-white group-hover:text-cyber-gold">{g.title}</span>
                  <span className="block text-sm text-gray-400">{g.blurb}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-cyber-gold">
                  <Download className="h-4 w-4" aria-hidden /> PDF, {g.kb} KB
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-white">Security alerts and new guides</h3>
            <p className="mt-1 text-gray-300">Posted on X and Telegram.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://x.com/cryptoopseccom" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyber-gold px-5 font-semibold text-cyber-dark transition-colors hover:bg-cyber-gold-dark">
              <SiX className="h-4 w-4" aria-hidden /> Follow on X
            </a>
            <a href="https://t.me/cryptoopseccom" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyber-gold px-5 font-semibold text-cyber-dark transition-colors hover:bg-cyber-gold-dark">
              <SiTelegram className="h-4 w-4" aria-hidden /> Join on Telegram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
