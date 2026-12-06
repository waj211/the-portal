import { Link } from "wouter";
import { homepageTrustBadges } from "@/config/homepage-trust-badges";

const footerLinks = {
  Platform: [
    { name: "Marketplace", href: "/marketplace" },
    { name: "Creator tools preview", href: "/mint-furniture" },
    { name: "API documentation", href: "/api-docs" },
  ],
  Resources: [
    { name: "Documentation", href: "/documentation" },
    { name: "About The Portal", href: "/about" },
  ],
  Support: [
    { name: "Help and guides", href: "/documentation" },
    { name: "Contact", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy notice", href: "/privacy" },
    { name: "Terms", href: "/terms" },
    { name: "Cookie information", href: "/privacy#cookies" },
    { name: "Privacy questions", href: "/contact?topic=privacy" },
  ],
};

export default function Footer() {
  const trustBadges = homepageTrustBadges.filter((badge) => badge.placement === "footer");

  return (
    <footer className="bg-slate-800 border-t border-slate-700 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
          {trustBadges.map((badge) => (
            <div key={badge.id} className="flex items-center space-x-3 glassmorphism px-6 py-3 rounded-lg">
              <i className={`${badge.icon} text-2xl ${badge.color}`} aria-hidden="true"></i>
              <div>
                <div className="font-orbitron font-bold text-sm">{badge.title}</div>
                <div className="text-xs text-gray-400">{badge.subtitle}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerLinks).map(([category, links], index) => {
            const colors = ["text-cyan-400", "text-purple-500", "text-blue-500", "text-cyan-400"];
            return (
              <div key={category}>
                <h4 className={`font-orbitron font-bold mb-4 ${colors[index]}`}>{category}</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="hover:text-white transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="border-t border-slate-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 The Portal.
            <span aria-hidden="true" className="rune-glyph text-cyan-400 mx-2">ᚦᛖ ᛈᛟᚱᛏᚨᛚ</span>
            Built as a digital-asset platform prototype.
          </p>
        </div>
      </div>
    </footer>
  );
}
