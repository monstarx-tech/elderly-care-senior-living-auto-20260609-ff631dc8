import React, { useState } from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";
import { ChevronDown, ChevronUp, MessageSquare, Download } from "lucide-react";

interface FAQProps {
  onGuideDownloadClick?: () => void;
}

export const ConcernBasedFaqAccordion: React.FC<FAQProps> = ({ onGuideDownloadClick }) => {
  const faqData = siteContent.faq;
  const colors = designSystem.colors;

  // Track expanded state of individual concern cards
  const [expandedId, setExpandedId] = useState<string | null>("f1");

  const toggleItem = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section 
      className="py-16 md:py-24"
      style={{ backgroundColor: colors.bg }} // Soft background tint
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core title headers */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-amber-700">
            EMOTIONAL & LOGISTICAL CLARITY
          </span>
          <h2 
            className="text-3xl md:text-5xl font-light italic leading-tight"
            style={{ fontFamily: designSystem.typography.fonts.display, color: colors.text }}
          >
            {faqData?.title ?? "Addressing Your Delicate Concerns"}
          </h2>
          <p className="text-stone-600 font-normal max-w-xl mx-auto text-sm md:text-base">
            {faqData?.subtitle ?? "We understand that discussing aging can bring up feelings of guilt, loss of control, and anxiety. We face these realities with honesty."}
          </p>
        </div>

        {/* Column Split: Left (Interactive Concern Accordion) | Right (Warm guide sidebar card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Left Column: Concern loop */}
          <div className="lg:col-span-8 space-y-4">
            {(faqData?.items ?? []).map((faq, index) => {
              const isExpanded = expandedId === faq.id;
              
              return (
                <div 
                  key={faq.id || index}
                  className="bg-white rounded-2xl border border-stone-200/50 overflow-hidden transition-all duration-300"
                  style={{ 
                    borderLeft: isExpanded ? `4px solid ${colors.accent}` : "1px solid rgba(220, 220, 220, 0.5)",
                    boxShadow: isExpanded ? "0 4px 20px rgba(28,39,48,0.04)" : "none"
                  }}
                >
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4 transition-colors hover:bg-stone-50/50"
                  >
                    <span 
                      className="text-base md:text-lg font-bold text-stone-900 tracking-wide"
                      style={{ fontFamily: designSystem.typography.fonts.body }}
                    >
                      {faq.question}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 flex-shrink-0" style={{ color: colors.accent }} />
                    ) : (
                      <ChevronDown className="w-5 h-5 flex-shrink-0" style={{ color: colors.secondary }} />
                    )}
                  </button>

                  {/* Expandable answer */}
                  <div 
                    className={`transition-all duration-300 overflow-hidden ${
                      isExpanded ? "max-h-96 opacity-100 border-t border-stone-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="p-6 text-stone-600 text-sm md:text-base leading-relaxed font-normal space-y-3">
                      <p>{faq.answer}</p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Right Column: Warm, educational resource sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-8">
            <div 
              className="p-8 rounded-3xl border border-stone-200/60 shadow-lg text-white space-y-6"
              style={{ backgroundColor: "#1C2730" }} // High-contrast warm container
            >
              <div className="w-10 h-10 rounded-xl bg-orange-100/10 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-amber-300" />
              </div>

              <div className="space-y-2">
                <h3 
                  className="text-xl md:text-2xl font-light italic"
                  style={{ fontFamily: designSystem.typography.fonts.display }}
                >
                  {faqData?.sidebar?.title ?? "Not sure they'll agree to help?"}
                </h3>
                <p className="text-stone-300 text-xs md:text-sm leading-relaxed font-light">
                  {faqData?.sidebar?.description ?? "Our team wrote a respectful, conversational script called 'Talking about help at home.'"}
                </p>
              </div>

              <button
                onClick={onGuideDownloadClick}
                className="w-full py-3 px-4 rounded-full font-semibold text-xs uppercase tracking-wider text-center transition-all bg-amber-400 hover:bg-amber-300 text-stone-900 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{faqData?.sidebar?.ctaText ?? "Download Dialogue Guide"}</span>
              </button>

              <p className="text-[10px] text-stone-400 text-center italic">
                * Zero personal data required. Quick PDF download.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
