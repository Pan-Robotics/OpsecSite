import { ArrowUpRight, Wallet } from "lucide-react";
import { ACCOUNTS_URL, APPS, APPS_URL, type AppDef } from "@/lib/apps";

function AppRow({ app }: { app: AppDef }) {
  const Icon = app.icon;
  const live = app.status === "live" && app.url;
  return (
    <div className="flex flex-col border-t border-cyber-gray/70 py-6">
      <div className="flex items-center gap-3">
        <Icon className={`h-6 w-6 ${live ? "text-cyber-gold" : "text-cyber-steel"}`} strokeWidth={1.75} aria-hidden />
        <h3 className="text-xl font-semibold text-white">{app.name}</h3>
        {!live && <span className="text-sm text-cyber-steel">Coming soon</span>}
      </div>
      <p className="mt-1 text-sm text-gray-400">{app.tagline}</p>
      <p className="mt-3 flex-1 leading-relaxed text-gray-300">{app.description}</p>
      {live && (
        <a href={app.url} className="mt-4 inline-flex items-center gap-1 font-semibold text-cyber-gold transition-colors hover:text-white">
          Open {app.name} <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      )}
    </div>
  );
}

export default function ToolsSection() {
  return (
    <section id="tools" className="border-t border-cyber-gray/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">CryptoOpsec apps</h2>
        <p className="mt-3 max-w-2xl text-lg text-gray-300">
          Security and research tools for people who hold their own keys. One wallet sign-in works across all of them.
        </p>

        <div className="mt-8 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {APPS.map((app) => <AppRow key={app.id} app={app} />)}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={APPS_URL} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-cyber-gold/50 px-5 font-semibold text-cyber-gold transition-colors hover:border-cyber-gold hover:bg-cyber-gold/10">
            All apps
          </a>
          <a href={`${ACCOUNTS_URL}/login`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 font-semibold text-gray-200 transition-colors hover:text-cyber-gold">
            <Wallet className="h-4 w-4" aria-hidden /> Sign in with a wallet
          </a>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-gray-400">
          Signing in is a wallet signature: no password and no email. New tools are announced on{" "}
          <a href="https://t.me/cryptoopseccom" target="_blank" rel="noopener noreferrer" className="text-cyber-gold hover:underline">Telegram</a>.
        </p>
      </div>
    </section>
  );
}
