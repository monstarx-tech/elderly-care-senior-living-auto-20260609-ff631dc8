import React from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";
import { MapPin, Compass, ArrowRight } from "lucide-react";

export const MapAndHomeVignettes: React.FC = () => {
  const localData = siteContent.localPresence;
  const colors = designSystem.colors;

  return (
    <section 
      className="py-16 md:py-24"
      style={{ backgroundColor: "#FFFFFF" }} // Clean layout backdrop
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold" style={{ color: colors.accent }}>
              LOCAL PRESENCE & GEOGRAPHY
            </span>
            <h2 
              className="text-3xl md:text-5xl font-light italic leading-tight text-stone-900"
              style={{ fontFamily: designSystem.typography.fonts.display }}
            >
              {localData?.headline ?? "Close by, even when you can't be."}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-stone-600 text-base md:text-lg leading-relaxed">
              {localData?.subheadline ?? "While our schedule details sit securely in your dashboard, our presence is physical. We live and volunteer in your parent's neighborhood."}
            </p>
          </div>
        </div>

        {/* Column Split: Left (Stylized map representation card) | Right (Home photo vignettes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Stylized vector-feeling map panel */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div 
              className="p-8 rounded-3xl border border-stone-200/60 shadow-sm grow flex flex-col justify-between relative overflow-hidden"
              style={{ backgroundColor: colors.bg }}
            >
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold tracking-widest uppercase opacity-75 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-700 animate-spin" style={{ animationDuration: "12s" }} />
                  {localData?.metroTitle ?? "Active Service Corridors"}
                </span>

                {/* Styled list of metro corridors */}
                <div className="space-y-3">
                  {(localData?.metros ?? []).map((metro, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3 p-3 bg-white rounded-xl border border-stone-200/40"
                    >
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.accent }} />
                      <span className="font-semibold text-stone-900 text-sm md:text-base">
                        {metro}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stylized vector map artwork or graphic illustration representer */}
              <div className="mt-8 border border-stone-200/80 rounded-2xl overflow-hidden bg-white/60 p-6 relative">
                
                {/* Visual Hook: Circle of care connecting pins overlay */}
                <div className="h-44 flex items-center justify-center relative">
                  
                  {/* Decorative map ocean layout */}
                  <div className="absolute inset-0 bg-blue-50/40 rounded-xl" />
                  
                  {/* Styled connections */}
                  <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-cyan-700 ring-4 ring-cyan-100 flex items-center justify-center">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                  </div>
                  <div className="absolute top-1/2 left-[48%] w-3 h-3 rounded-full bg-cyan-700 ring-4 ring-cyan-100 flex items-center justify-center">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                  </div>
                  <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-cyan-700 ring-4 ring-cyan-100 flex items-center justify-center">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                  </div>

                  {/* Connected line trace */}
                  <svg className="absolute inset-0 w-full h-full stroke-stone-300 stroke-2 stroke-dasharray-[4,2] fill-none">
                    <path d="M 80 40 Q 150 70 200 90 T 320 120" />
                  </svg>

                  <span className="font-mono text-[10px] uppercase font-bold text-stone-400 absolute bottom-3 z-10">
                    Active Pacific Coast & Mountain Corridors
                  </span>

                </div>

              </div>

            </div>
          </div>

          {/* Right: Unposed photo vignettes with captions */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-center">
            {(localData?.vignettes ?? []).map((vignette, index) => (
              <div 
                key={vignette.id || index}
                className="group flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl border border-stone-200/50 shadow-sm hover:shadow-md transition-all duration-300 bg-[#FAF8F5]"
              >
                <div className="w-full sm:w-44 h-32 rounded-xl overflow-hidden flex-shrink-0 relative">
                  <img 
                    src={vignette.imageUrl} 
                    alt={vignette.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent transition-all duration-300 pointer-events-none" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.secondary }} />
                    <span className="text-xs uppercase font-extrabold tracking-wider text-stone-500">
                      Vignette 0{index + 1}
                    </span>
                  </div>
                  <p className="text-stone-700 text-sm md:text-base font-normal leading-relaxed">
                    {vignette.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
