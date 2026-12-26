import { Brand } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cyber-dark px-4 py-6 text-white sm:px-8">
      <Brand />
      <div className="mx-auto mt-32 max-w-xl">
        <h1 className="text-3xl font-semibold">That page doesn&apos;t exist</h1>
        <p className="mt-3 text-gray-300">The link may be old or mistyped.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href="/" className="inline-flex min-h-11 items-center rounded-lg bg-cyber-gold px-5 font-semibold text-cyber-dark hover:bg-cyber-gold-dark">Go to the home page</a>
          <a href="/#resources" className="inline-flex min-h-11 items-center font-semibold text-cyber-gold hover:text-white">Browse the guides</a>
        </div>
      </div>
    </div>
  );
}
