import { homepageTrustBadges } from "@/config/homepage-trust-badges";

export default function Footer() {
  const trustBadges = homepageTrustBadges.filter((badge) => badge.placement === "footer");

  const footerLinks = {
    Platform: [
      { name: "Marketplace", href: "#" },
      { name: "Creator Tools", href: "#" },
      { name: "API Center", href: "#" },
      { name: "Analytics", href: "#" },
    ],
    Resources: [
      { name: "Documentation", href: "#" },
      { name: "Tutorials", href: "#" },
      { name: "Community", href: "#" },
      { name: "Blog", href: "#" },
    ],
    Support: [
      { name: "Help Center", href: "#" },
      { name: "Contact NPC", href: "#" },
      { name: "Status Page", href: "#" },
      { name: "Bug Reports", href: "#" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "GDPR Rights", href: "#" },
    ],
  };

  return (
    <footer className="bg-slate-800 border-t border-slate-700 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Trust and privacy badges */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
          {trustBadges.map((badge) => (
            <div key={badge.id} className="flex items-center space-x-3 glassmorphism px-6 py-3 rounded-lg">
              <i className={`${badge.icon} text-2xl ${badge.color}`}></i>
              <div>
                <div className="font-orbitron font-bold text-sm">{badge.title}</div>
                <div className="text-xs text-gray-400">{badge.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerLinks).map(([category, links], index) => {
            const colors = ["text-cyan-400", "text-purple-500", "text-blue-500", "text-cyan-400"];
            return (
              <div key={category}>
                <h4 className={`font-orbitron font-bold mb-4 ${colors[index]}`}>{category}</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="hover:text-white transition-colors">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        
        {/* Copyright */}
        <div className="border-t border-slate-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 The Portal. All rights reserved. 
            <span aria-hidden="true" className="rune-glyph text-cyan-400 mx-2">ᚦᛖ ᛈᛟᚱᛏᚨᛚ</span>
            Built with <span className="text-red-400">♥</span> for the decentralized future.
          </p>
        </div>
      </div>
    </footer>
  );
}
