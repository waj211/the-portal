import InfoPageLayout from "@/components/info-page-layout";

export default function Terms() {
  return (
    <InfoPageLayout
      title="Terms"
      description="These draft terms describe the prototype as it currently works and require review before being treated as final."
    >
      <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-4 font-semibold text-amber-200">
        Draft. Pending legal review.
      </p>

      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Prototype features</h2>
        <p>
          The Portal is a software prototype. Marketplace and trading screens do not contain
          verified live inventory, orders, or account balances. Furniture minting and property
          tokenization screens do not submit blockchain transactions or create tokens.
        </p>
      </section>

      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Wallet sign-in</h2>
        <p>
          Wallet sign-in uses a one-time signed message to verify control of an address. It is not
          a transaction and does not request a payment. Never share a private key or recovery
          phrase with The Portal or anyone claiming to represent it.
        </p>
      </section>

      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Pricing and information</h2>
        <p>
          The site displays owner-approved plan prices, but subscription checkout and billing are
          not connected. Site content, including prices and cryptocurrency data, is informational
          and is not financial, investment, or legal advice.
        </p>
      </section>

      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Contact</h2>
        <p>Questions about these draft terms can be sent through the contact page.</p>
        <a className="text-cyan-300 underline underline-offset-4" href="/contact">
          Contact The Portal
        </a>
      </section>
    </InfoPageLayout>
  );
}
