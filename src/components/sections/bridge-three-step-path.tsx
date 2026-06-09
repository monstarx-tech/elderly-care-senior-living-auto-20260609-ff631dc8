import React from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";
import { Phone, ClipboardSignature, Users2, FileText, ArrowUpRight } from "lucide-react";

interface BridgeProps {
  onPlanDownloadClick?: () => void;
}

export const BridgeThreeStepPath: React.FC<BridgeProps> = ({ onPlanDownloadClick }) => {
  const processData = siteContent.process;
  const colors = designSystem.colors;

  // Map step index to standard icons
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Phone className="w-6 h-6" style={{ color: colors.accent }} />;
      case 1:
        return <ClipboardSignature className="w-6 h-6" style={{ color: colors.accent }} />;
      default:
        return <Users2 className="w-6 h-6" style={{ color: colors.accent }} />;
    }
  };

  return (
    <section 
      className="py-16 md:py-24"
      style={{ backgroundColor: colors.bg }} // Warm background
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Modern section headers */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold" style={{ color: colors.secondary }}>
            SIMPLE onboarding
          </span>
          <h2 
            className="text-3xl md:text-5xl font-light italic leading-tight"
            style={{ fontFamily: designSystem.typography.fonts.display, color: colors.text }}
          >
            {processData?.title ?? "Your Simple Bridge to Peace of Mind"}
          </h2>
          <p className="text-stone-600 font-normal max-w-xl mx-auto text-base">
            {processData?.subtitle ?? "Setting up care shouldn't feel like another job. We keep our onboarding human-led."}
          </p>
        </div>

        {/* Overlapping Connected Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Subtle line background to connect steps */}
          <div className="hidden md:block absolute left-1/10 right-1/10 top-1/2 h-0.5 border-t-2 border-dashed border-stone-300 -translate-y-12 z-0" />

          {(processData?.steps ?? []).map((step, index) => (
            <div 
              key={step.id || index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 relative z-10 border border-stone-100 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Step badge & Icon node */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: colors.accentLight }}>
                    {getStepIcon(index)}
                  </div>
                  <span className="text-sm font-bold font-mono opacity-40">
                    STEP {step.stepNumber}
                  </span>
                </div>

                {/* Step details */}
                <div className="space-y-2">
                  <h3 
                    className="text-lg md:text-xl font-bold text-stone-900"
                    style={{ fontFamily: designSystem.typography.fonts.body }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

              </div>

              {/* Stakeholder annotation */}
              <div className="mt-6 pt-4 border-t border-stone-50 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 tracking-wider">
                  {step.stakeholders}
                </span>
                
                {/* Visual marker */}
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.secondary }} />
              </div>

            </div>
          ))}

        </div>

        {/* Low-pressure Conversion Helper & PDF download callout */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-xs font-semibold text-stone-500 max-w-md mx-auto leading-relaxed">
            {processData?.note ?? "Most families start with 4–6 hours of weekly support, scaling up or down as life unfolds."}
          </p>

          <button
            onClick={onPlanDownloadClick}
            className="inline-flex items-center gap-2 group text-sm font-bold transition-all underline decoration-dotted hover:decoration-solid hover:opacity-80"
            style={{ color: colors.accent }}
          >
            <FileText className="w-4 h-4" />
            <span>{processData?.secondaryCta ?? "Download a sample care plan (PDF)"}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
