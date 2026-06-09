import React from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";
import { CheckCircle2, ArrowRight, Clock, Star } from "lucide-react";

interface HeroProps {
  onCtaClick?: () => void;
  onSecondaryClick?: () => void;
}

export const NarrativeHero: React.FC<HeroProps> = ({ onCtaClick, onSecondaryClick }) => {
  const heroData = siteContent.hero;
  const colors = designSystem.colors;

  // Render a lovely circle of care avatar style check-in status
  return (
    <section 
      className="relative overflow-hidden py-12 md:py-20 lg:py-28"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {/* Decorative Overlapping Soft Circles in Background */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full pointer-events-none opacity-20 blur-3xl" style={{ backgroundColor: colors.secondary }} />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full pointer-events-none opacity-10 blur-3xl" style={{ backgroundColor: colors.accent }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative Copy & Status Chips */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span 
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase"
                style={{ backgroundColor: colors.secondaryLight, color: colors.text }}
              >
                {heroData?.eyebrow ?? "For families caring from a distance"}
              </span>
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-light italic leading-tight"
                style={{ fontFamily: designSystem.typography.fonts.display }}
              >
                {heroData?.headline ?? "Keep mom at home — and in the loop."}
              </h1>
              <p className="text-lg md:text-xl font-normal leading-relaxed text-slate-800 max-w-2xl">
                {heroData?.subheadline ?? "We coordinate trusted in-home help and send you clear, human updates."}
              </p>
            </div>

            {/* Conversation primary CTA & Secondary link */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onCtaClick}
                className="px-8 py-4 rounded-full font-semibold text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-center"
                style={{ backgroundColor: colors.accent }}
              >
                {heroData?.primaryCta ?? "Schedule a 20-minute care consult"}
              </button>
              
              <button
                onClick={onSecondaryClick}
                className="inline-flex items-center justify-center gap-2 group py-3 px-4 rounded-full hover:bg-white/40 transition-colors text-sm font-semibold"
                style={{ color: colors.accent }}
              >
                <span>{heroData?.secondaryCta ?? "See how HarborCircle works"}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Dynamic Status List (Today at a glance) representing dashboard updates */}
            <div 
              className="p-6 md:p-8 rounded-2xl border border-stone-200/60"
              style={{ backgroundColor: colors.cardBg }}
            >
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-100">
                <h3 className="font-semibold text-sm tracking-widest uppercase opacity-85 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: colors.accent }} />
                  {heroData?.todayUpdatesTitle ?? "Today's Circle Updates"}
                </h3>
                <span className="text-xs text-stone-500 font-medium">Real-time Coordination</span>
              </div>
              
              <div className="space-y-4">
                {(heroData?.todayUpdates ?? []).map((update, index) => (
                  <div key={update.id || index} className="flex items-start gap-4 group">
                    <div className="flex flex-col items-center">
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold"
                        style={{ backgroundColor: colors.accentLight, color: colors.accent }}
                      >
                        {index + 1}
                      </div>
                      {index < (heroData?.todayUpdates ?? []).length - 1 && (
                        <div className="w-0.5 h-10 bg-stone-200/80 my-1" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: colors.mutedBg }}>
                          {update.time}
                        </span>
                        <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-stone-700 font-medium">
                        {update.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive layered photo with Circle of Care overlay */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Visual Hook: Circle of care overlapping ring */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-4 border-dashed opacity-30 pointer-events-none" style={{ borderColor: colors.secondary }} />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full border-4 border-double opacity-40 pointer-events-none" style={{ borderColor: colors.accent }} />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl z-10 border-4 border-white">
              <img
                src={heroData?.heroImageUrl || "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1200"}
                alt={heroData?.heroImageAlt || "Older parent sitting cozy at kitchen"}
                className="w-full h-[400px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Tide-line Overlay at image bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent pointer-events-none" />

              {/* Overlapping circle badge ('Next Visit') */}
              <div 
                className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl text-white shadow-xl backdrop-blur-md flex items-center gap-4 border"
                style={{ backgroundColor: "rgba(28, 39, 48, 0.95)", borderColor: "rgba(255,255,255,0.15)" }}
              >
                {/* Micro circle avatar representer */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2" style={{ borderColor: colors.secondary }}>
                    <img 
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120" 
                      alt="Rosa Care Partner" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-emerald-500" />
                </div>
                <div>
                  <span className="text-xs tracking-widest uppercase opacity-75 font-semibold text-stone-300 block">
                    {heroData?.nextVisitLabel ?? "Next Visit"}
                  </span>
                  <p className="font-semibold text-white text-base">
                    {heroData?.nextVisitTime ?? "Today, 3:00 pm"}
                  </p>
                  <p className="text-xs text-[#D9B07C]">
                    with {heroData?.nextVisitWith ?? "Rosa (Care Partner)"}
                  </p>
                </div>
              </div>

            </div>

            {/* Micro Rating assurance card */}
            <div 
              className="absolute -top-4 right-4 z-20 px-4 py-2 rounded-xl bg-white shadow-lg space-y-1 border border-stone-100 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center">
                <Star className="w-4 h-4 fill-[#D9B07C] text-[#D9B07C]" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-800">Portland Care-Certified</p>
                <p className="text-[10px] text-stone-500">100% Vetted Local Staff</p>
              </div>
            </div>

          </div>

        </div>
      </div>
      
      {/* Visual Hook: Tide-line motif divider */}
      <div className="mt-8 tide-line" />
    </section>
  );
};
