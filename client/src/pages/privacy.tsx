import InfoPageLayout from "@/components/info-page-layout";

export default function Privacy() {
  return (
    <InfoPageLayout
      title="Privacy notice"
      description="This draft describes the prototype's current data flows. It is not a statement of legal compliance."
    >
      <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-4 font-semibold text-amber-200">
        Draft. Pending legal review.
      </p>

      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Account and wallet sign-in</h2>
        <p>
          Email accounts store a username, email address, role selection, and a password hash.
          The Portal uses a server-side session cookie to keep an account signed in. The cookie is
          HttpOnly, uses SameSite=Lax, and is marked Secure in production.
        </p>
        <p>
          Wallet sign-in asks a wallet to sign a one-time Sign-In with Ethereum message. The
          message is verified by the server; the wallet address is stored in lowercase. The
          signature itself is used for verification and is not stored as an account field.
        </p>
      </section>

      <section id="cookies" className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Cookies and security checks</h2>
        <p>
          The session cookie is used to maintain sign-in state. When both Turnstile keys are
          configured, signup and some repeated login attempts use Cloudflare Turnstile; a
          verification token and network information may be sent to Cloudflare. When either key
          is missing, the widget is hidden and signup uses a stricter rate limit and a hidden
          anti-spam field instead.
        </p>
      </section>

      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Contact messages</h2>
        <p>
          If you use the contact form, the name, email address, message, and submission time are
          stored so the owner can review the request. Do not include passwords, private keys, or
          wallet recovery phrases.
        </p>
      </section>

      <section className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">External services</h2>
        <p>
          Cryptocurrency prices are fetched from CoinGecko by the server. The price request does
          not include account details. The current guided tour uses prewritten answers; no AI chat
          provider is connected.
        </p>
      </section>

      <section id="privacy-questions" className="glassmorphism rounded-xl border border-slate-700 p-6 space-y-3">
        <h2 className="font-orbitron text-xl text-cyan-300">Questions about this draft</h2>
        <p>Contact the owner to ask about the information described here or request a correction.</p>
        <a className="text-cyan-300 underline underline-offset-4" href="/contact?topic=privacy">
          Contact The Portal
        </a>
      </section>
    </InfoPageLayout>
  );
}
