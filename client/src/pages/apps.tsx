import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import AccountMenu from "@/components/account-menu";
import { Brand } from "@/components/logo";
import { useAccount } from "@/lib/account";
import { ACCOUNTS_URL, APPS, SITE_URL, type AppDef } from "@/lib/apps";

function AppRow({ app, signedIn }: { app: AppDef; signedIn: boolean }) {
  const Icon = app.icon;
  const live = app.status === "live" && app.url;
  return (
    <div className="flex flex-col border-t border-cyber-gray/70 py-6">
      <div className="flex items-center gap-3">
        <Icon className={`h-6 w-6 ${live ? "text-cyber-gold" : "text-cyber-steel"}`} strokeWidth={1.75} aria-hidden />
        <h2 className="text-xl font-semibold text-white">{app.name}</h2>
        {!live && <span className="text-sm text-cyber-steel">Coming soon</span>}
      </div>
      <p className="mt-1 text-sm text-gray-400">{app.tagline}</p>
      <p className="mt-3 leading-relaxed text-gray-300">{app.description}</p>
      <ul className="mt-3 flex-1 space-y-1 text-sm text-gray-400">
        {app.features.map((f) => <li key={f}>{f}</li>)}
        {app.signIn && signedIn && <li className="text-gray-200">Signed in with your CryptoOpsec account</li>}
      </ul>
      {live && (
        <a href={app.url} className="mt-5 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-lg bg-cyber-gold px-5 font-semibold text-cyber-dark transition-colors hover:bg-cyber-gold-dark">
          Open {app.name} <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      )}
    </div>
  );
}

export default function Apps() {
  const [query, setQuery] = useState("");
  const { user } = useAccount();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return APPS;
    return APPS.filter((a) => [a.name, a.tagline, a.description, a.category, ...a.features].join(" ").toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="min-h-screen bg-cyber-dark text-white">
      <header className="border-b border-cyber-gray">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Brand href={SITE_URL} suffix="Apps" />
          <div className="flex items-center gap-5">
            <a href={SITE_URL} className="hidden text-sm text-gray-300 transition-colors hover:text-cyber-gold sm:inline">Guides</a>
            <AccountMenu compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <h1 className="text-4xl font-semibold sm:text-5xl">Apps</h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-300">Security and research tools for people who hold their own keys.</p>
        {user ? (
          <p className="mt-2 max-w-2xl text-sm text-gray-400">Signed in as <span className="text-white">@{user.handle}</span>.</p>
        ) : (
          <p className="mt-2 max-w-2xl text-sm text-gray-400">
            <a href={`${ACCOUNTS_URL}/login?return_to=https://apps.cryptoopsec.com/`} className="text-cyber-gold hover:underline">Sign in with a wallet</a> once
            and every app knows you. No password, no email.
          </p>
        )}

        {APPS.length > 6 && (
          <div className="relative mt-8 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyber-steel" aria-hidden />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search apps" aria-label="Search apps"
              className="w-full rounded-lg border border-cyber-gray bg-cyber-slate py-2.5 pl-10 pr-4 text-white placeholder:text-cyber-steel focus:border-cyber-gold focus:outline-none" />
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="py-16 text-cyber-steel">No apps match &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="mt-10 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((app) => <AppRow key={app.id} app={app} signedIn={Boolean(user)} />)}
          </div>
        )}
      </main>

      <footer className="border-t border-cyber-gray py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-2 px-4 text-sm text-gray-400 sm:px-6 lg:px-8">
          <a href={SITE_URL} className="hover:text-cyber-gold">cryptoopsec.com</a>
          <a href={`${ACCOUNTS_URL}/account`} className="hover:text-cyber-gold">Your account</a>
          <a href="https://t.me/cryptoopseccom" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-gold">Telegram</a>
          <span>&copy; {new Date().getFullYear()} CryptoOpsec.com. Research aid, not financial advice.</span>
        </div>
      </footer>
    </div>
  );
}
