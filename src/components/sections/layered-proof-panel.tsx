import React from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";
import { Quote, Phone, ShieldCheck, ArrowRight, UserCheck } from "lucide-react";

export const LayeredProofPanel: React.FC = () => {
  const evidenceData = siteContent.evidence;
  const colors = designSystem.colors;

  return (
    <section 
      className="py-16 md:py-24"
      style={{ backgroundColor: colors.bg }} // Warm background base
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core quote anchor with stylized secondary quote quote element */}
        <div 
          className="max-w-4xl mx-auto rounded-3xl p-8 md:p-12 shadow-sm border border-stone-200/60 mb-16 relative overflow-hidden"
          style={{ backgroundColor: colors.cardBg }}
        >
          {/* Large display quote icon */}
          <div className="absolute right-6 top-6 opacity-5 pointer-events-none">
            <Quote className="w-32 h-32" />
          </div>

          <div className="space-y-6 relative z-10 text-center">
            <p 
              className="text-2xl md:text-3xl lg:text-4xl font-light italic leading-relaxed text-stone-900"
              style={{ fontFamily: designSystem.typography.fonts.display }}
            >
              {evidenceData?.featuredQuote}
            </p>
            <div>
              <p className="font-bold text-stone-900 text-base">
                — {evidenceData?.featuredQuoteAuthor}
              </p>
              <p className="text-xs tracking-wider uppercase text-amber-700 font-semibold mt-1">
                {evidenceData?.featuredQuoteDuration}
              </p>
            </div>
          </div>
        </div>

        {/* Narrative head: Section Title */}
        <div className="text-center mb-12">
          <h2 
            className="text-2xl md:text-4xl font-light italic text-[#1C2730]"
            style={{ fontFamily: designSystem.typography.fonts.display }}
          >
            {evidenceData?.title ?? "The Confidence of a Dedicated Professional Node"}
          </h2>
          <div className="w-16 h-0.5 mx-auto mt-4" style={{ backgroundColor: colors.accent }} />
        </div>

        {/* Two-Column Layout: Left (Coordinator profile) | Right (Styled updates panel) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch mt-8">
          
          {/* Left Column: Portrait Card of Professional Care Coordinator */}
          <div 
            className="rounded-3xl p-6 md:p-8 shadow-sm border border-stone-200/40 flex flex-col justify-between"
            style={{ backgroundColor: colors.cardBg }}
          >
            <div className="space-y-6">
              <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500 block">
                FAMILY ADVOCATE PROFILE
              </span>
              
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                  {/* Circle layout portrait */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-stone-100 shadow-md">
                    <img 
                      src={evidenceData?.coordinator?.imageUrl} 
                      alt={evidenceData?.coordinator?.imageAlt} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Small verified dot */}
                  <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-white" />
                  </span>
                </div>

                <div className="text-center sm:text-left space-y-1">
                  <h3 
                    className="text-2xl font-semibold italic text-stone-900"
                    style={{ fontFamily: designSystem.typography.fonts.display }}
                  >
                    {evidenceData?.coordinator?.name}
                  </h3>
                  <p className="text-xs font-bold text-cyan-800 tracking-wide">
                    {evidenceData?.coordinator?.title}
                  </p>
                  <p className="text-xs text-stone-500 font-semibold inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Vetted Registered Nurse
                  </p>
                </div>
              </div>

              <p className="text-stone-600 text-sm md:text-base leading-relaxed italic">
                "{evidenceData?.coordinator?.bio}"
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-400 font-medium">Available for scheduling requests</span>
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-800">
                <Phone className="w-3.5 h-3.5" style={{ color: colors.secondary }} />
                <span>Immediate Portland Direct Node</span>
              </div>
            </div>
          </div>

          {/* Right Column: Stylized Mockup of Dashboard "Family Update" feed */}
          <div 
            className="rounded-3xl p-6 md:p-8 shadow-sm border border-stone-200/40"
            style={{ backgroundColor: "#1C2730", color: "#FFFFFF" }} // Deep contrast visual backdrop
          >
            <div className="space-y-6">
              
              <div className="flex justify-between items-center pb-2 border-b border-stone-800">
                <div>
                  <span className="text-[10px] tracking-widest uppercase font-bold text-teal-400">
                    MEMBER CONSOLE PREVIEW
                  </span>
                  <h4 
                    className="text-lg md:text-xl font-light text-stone-100 tracking-wide mt-0.5"
                    style={{ fontFamily: designSystem.typography.fonts.display }}
                  >
                    {evidenceData?.mockup?.title ?? "HarborCircle Live Update View"}
                  </h4>
                </div>
                {/* Minimalist circular badge */}
                <span className="text-[10px] font-mono px-2 py-0.5 rounded text-stone-300 bg-stone-800">
                  Secure HTTPS
                </span>
              </div>

              {/* Sample timeline feed */}
              <div className="space-y-4">
                {(evidenceData?.mockup?.updates ?? []).map((markupItem, index) => (
                  <div 
                    key={markupItem.id || index}
                    className="p-4 rounded-xl bg-stone-850/60 border border-stone-800 hover:border-stone-700 transition-colors space-y-1 block"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {markupItem.status}
                      </span>
                      <span className="text-stone-400 font-mono text-[11px]">{markupItem.time}</span>
                    </div>
                    <p className="text-stone-200 text-xs md:text-sm leading-relaxed mt-1 font-light">
                      {markupItem.notes}
                    </p>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-stone-400 italic text-center pt-2">
                * Names and private conditions are strictly anonymized on our child-facing system.
              </div>

            </div>
          </div>

        </div>

        {/* Low-key alignment layout partner logos */}
        <div className="mt-16 pt-12 border-t border-stone-300/40 text-center space-y-6">
          <p className="text-xs uppercase font-extrabold tracking-widest text-[#1C2730] opacity-60">
            {evidenceData?.partnersLabel ?? "Trusted alongside and coordinated with leading health networks"}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-80 filter grayscale">
            {(evidenceData?.partners ?? []).map((partnerName, index) => (
              <div 
                key={index} 
                className="text-sm font-semibold tracking-wide"
                style={{ color: colors.text }}
              >
                ✦ {partnerName}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
