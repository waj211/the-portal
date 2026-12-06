import { homepageTrustBadges } from "@/config/homepage-trust-badges";

export default function MissionStrip() {
  const features = homepageTrustBadges.filter((badge) => badge.placement === "mission-strip");

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-800 to-slate-900 py-4">
      <div className="flex items-center whitespace-nowrap animate-scroll-x">
        <div className="flex items-center space-x-12 text-lg">
          {features.map((feature) => (
            <span key={feature.id} className="flex items-center">
              <i className={`${feature.icon} ${feature.color} mr-2`}></i>
              <span>{feature.label}</span>
              {"note" in feature && feature.note && (
                <span className="ml-2 text-xs text-gray-400">{feature.note}</span>
              )}
              {"decorativeRune" in feature && feature.decorativeRune && (
                <span aria-hidden="true" className="rune-glyph text-xs ml-2">
                  {feature.decorativeRune}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
