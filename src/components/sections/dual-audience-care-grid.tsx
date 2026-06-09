import React from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";
import { Home, Calendar, Activity, Heart, Clock, PhoneCall, LucideIcon } from "lucide-react";

export const DualAudienceCareGrid: React.FC = () => {
  const pairingData = siteContent.servicePairing;
  const colors = designSystem.colors;

  // React component mapping helper
  const getIcon = (iconName: string): JSX.Element => {
    const iconClass = "w-5 h-5";
    switch (iconName) {
      case "Home":
        return <Home className={iconClass} style={{ color: colors.secondary }} />;
      case "Calendar":
        return <Calendar className={iconClass} style={{ color: colors.secondary }} />;
      case "Activity":
        return <Activity className={iconClass} style={{ color: colors.secondary }} />;
      case "Heart":
        return <Heart className={iconClass} style={{ color: colors.accent }} />;
      case "Clock":
        return <Clock className={iconClass} style={{ color: colors.accent }} />;
      case "PhoneCall":
        return <PhoneCall className={iconClass} style={{ color: colors.accent }} />;
      default:
        return <Activity className={iconClass} style={{ color: colors.accent }} />;
    }
  };

  return (
    <section 
      className="py-16 md:py-24"
      style={{ backgroundColor: "#FAF8F5" }} // Balanced hybrid background
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dual target prompt alignment */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-amber-700">
            COMPLEMENTARY SERVICE STRUCTURE
          </span>
          <h2 
            className="text-3xl md:text-5xl font-light italic leading-tight"
            style={{ fontFamily: designSystem.typography.fonts.display, color: colors.text }}
          >
            {pairingData?.title ?? "Two Perspectives, One Connected Circle"}
          </h2>
          <p className="text-stone-600 font-normal max-w-xl mx-auto text-base">
            {pairingData?.subtitle ?? "We solve both the immediate physical needs of seniors and the emotional visibility needs of distant families."}
          </p>
        </div>

        {/* Master columns split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* Column A: For aging parent */}
          <div 
            className="rounded-3xl p-6 md:p-10 border transition-all duration-300"
            style={{ 
              backgroundColor: "rgba(217, 176, 124, 0.05)", 
              borderColor: "rgba(217, 176, 124, 0.3)" 
            }}
          >
            {/* Column badge */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.secondary }} />
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800">
                  {pairingData?.parentColumnLabel ?? "NURTURING INDEPENDENCE"}
                </p>
                <h3 
                  className="text-2xl font-semibold italic text-stone-900 mt-0.5"
                  style={{ fontFamily: designSystem.typography.fonts.display }}
                >
                  {pairingData?.parentColumnTitle ?? "For your parent at home"}
                </h3>
              </div>
            </div>

            {/* List stacked cards */}
            <div className="space-y-6">
              {(pairingData?.parentServices ?? []).map((service, index) => (
                <div 
                  key={service.id || index}
                  className="bg-white p-6 rounded-2xl border border-stone-200/50 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-orange-50/50">
                      {getIcon(service.iconName)}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-lg text-stone-900">
                        {service.title}
                      </h4>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Column B: For you / family */}
          <div 
            className="rounded-3xl p-6 md:p-10 border transition-all duration-300"
            style={{ 
              backgroundColor: "rgba(44, 111, 130, 0.04)", 
              borderColor: "rgba(44, 111, 130, 0.25)" 
            }}
          >
            {/* Column badge */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.accent }} />
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-800">
                  {pairingData?.childColumnLabel ?? "GENTLE VISIBILITY & CALM"}
                </p>
                <h3 
                  className="text-2xl font-semibold italic text-stone-900 mt-0.5"
                  style={{ fontFamily: designSystem.typography.fonts.display }}
                >
                  {pairingData?.childColumnTitle ?? "For you, from afar"}
                </h3>
              </div>
            </div>

            {/* List stacked cards */}
            <div className="space-y-6">
              {(pairingData?.childServices ?? []).map((service, index) => (
                <div 
                  key={service.id || index}
                  className="bg-white p-6 rounded-2xl border border-stone-200/50 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-cyan-50/50">
                      {getIcon(service.iconName)}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-lg text-stone-900">
                        {service.title}
                      </h4>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
