import React from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";

export const ChapteredDayInTheLife: React.FC = () => {
  const dayData = siteContent.dayInTheLife;
  const colors = designSystem.colors;

  return (
    <section 
      className="py-16 md:py-24"
      style={{ backgroundColor: "#FDFDFD" }} // Very light tint variant
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Narrated Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold opacity-80" style={{ color: colors.accent }}>
            {dayData?.chaptersTitle ?? "A typical Tuesday for Elaine, 82"}
          </span>
          <h2 
            className="text-3xl md:text-5xl font-light italic leading-tight"
            style={{ fontFamily: designSystem.typography.fonts.display, color: colors.text }}
          >
            {dayData?.title ?? "A Day in the Life with HarborCircle"}
          </h2>
          <div className="w-12 h-0.5 mx-auto opacity-40" style={{ backgroundColor: colors.secondary }} />
          <p className="text-stone-600 font-normal mt-3 max-w-2xl text-base md:text-lg">
            {dayData?.subtitle ?? "We quietly orchestrate your parent's day."}
          </p>
        </div>

        {/* Story chapters stacked vertically with alternating layout */}
        <div className="relative border-l-2 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-0.5 md:before:bg-stone-200 space-y-12 md:space-y-20">
          
          {(dayData?.chapters ?? []).map((chapter, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={chapter.id || index}
                className={`relative flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-16 items-center`}
              >
                {/* Timeline circle indicator for desktop */}
                <div 
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white shadow-md items-center justify-center z-10"
                  style={{ backgroundColor: colors.secondary }}
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                {/* Left content block on even, right content block on odd */}
                <div className={`space-y-4 ${isEven ? "md:order-1 md:text-right" : "md:order-2 md:text-left"}`}>
                  <div className={`flex items-center gap-3 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                    <span 
                      className="px-3 py-1 font-mono text-xs font-semibold rounded-full"
                      style={{ backgroundColor: colors.accentLight, color: colors.accent }}
                    >
                      {chapter.time}
                    </span>
                    <span className="text-xs uppercase font-extrabold tracking-wider text-amber-700">
                      CH. 0{index + 1}
                    </span>
                  </div>
                  
                  <h3 
                    className="text-2xl font-semibold italic text-slate-900"
                    style={{ fontFamily: designSystem.typography.fonts.display }}
                  >
                    {chapter.title}
                  </h3>
                  
                  <p className="text-stone-600 text-sm md:text-base leading-relaxed font-normal max-w-md ml-auto mr-auto md:ml-0 md:mr-0 inline-block">
                    {chapter.description}
                  </p>
                </div>

                {/* Supporting unposed natural photography */}
                <div className={`relative ${isEven ? "md:order-2" : "md:order-1"}`}>
                  <div className="overflow-hidden rounded-2xl shadow-md border-4 border-white transition-all duration-500 hover:shadow-lg">
                    <img 
                      src={chapter.imageUrl} 
                      alt={chapter.imageAlt}
                      className="w-full h-48 md:h-64 object-cover" 
                    />
                    <div className="absolute inset-0 bg-stone-900/5 hover:bg-transparent transition-all duration-300 pointer-events-none" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Narrative closure message flow */}
        <div className="mt-16 md:mt-24 p-8 text-center rounded-2xl" style={{ backgroundColor: colors.bg }}>
          <p 
            className="text-xl md:text-2xl font-light italic text-[#1C2730]"
            style={{ fontFamily: designSystem.typography.fonts.display }}
          >
            {dayData?.summary ?? "You see what matters, without needing to manage every detail."}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.accent }} />
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.secondary }} />
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.accent }} />
          </div>
        </div>

      </div>
      
      {/* Light Tide-line motif divider */}
      <div className="mt-16 tide-line-light" />
    </section>
  );
};
