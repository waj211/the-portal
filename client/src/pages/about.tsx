import InfoPageLayout from "@/components/info-page-layout";

export default function About() {
  return (
    <InfoPageLayout
      title="About The Portal"
      description="The Portal is a platform concept exploring how traditional real estate and digital assets could work together."
    >
      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">What is available now</h2>
        <p>
          Visitors can create an email account, sign in with a supported wallet, read the product
          guide, and view the owner-approved subscription prices. Wallet sign-in requires a signed
          message and does not submit a blockchain transaction.
        </p>
        <p>
          Marketplace inventory and trading records are not connected. Furniture minting and
          property-tokenization screens are prototypes, not live blockchain services. Pricing is
          displayed for information; checkout is not connected.
        </p>
      </section>
      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Get in touch</h2>
        <p>For questions about the current prototype, use the contact form.</p>
        <a className="text-cyan-300 underline underline-offset-4" href="/contact">
          Contact The Portal
        </a>
      </section>
    </InfoPageLayout>
  );
}
