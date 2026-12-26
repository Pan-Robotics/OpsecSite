export default function IntroSection() {
  return (
    <section id="intro" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="section-title">What is crypto operational security?</h2>
            <p className="mt-5 text-lg font-semibold text-white">Crypto isn&apos;t risky. Poor OPSEC is.</p>
            <p className="mt-3 text-lg leading-relaxed text-gray-300">
              Operational security (OPSEC) in crypto means protecting what you hold through steady habits, knowing the
              threats, and using the right tools.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              In Web3 you are your own bank. These guides take you from a first wallet to cold storage, one step at a time.
            </p>
          </div>
          <img
            src="/img/intro-security.jpg"
            width={1200}
            height={800}
            loading="lazy"
            alt="Close-up of a circuit board lit in blue, standing in for the systems that keep keys safe"
            className="h-auto w-full rounded-xl border border-cyber-gray"
          />
        </div>
      </div>
    </section>
  );
}
