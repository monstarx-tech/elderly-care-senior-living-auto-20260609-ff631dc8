import React, { useState } from "react";
import { siteContent } from "../../lib/siteContent";
import { designSystem } from "../../lib/designSystem";
import { Mail, CheckCircle, HelpCircle } from "lucide-react";

export const GentleConsultInvitation: React.FC = () => {
  const convData = siteContent.conversion;
  const colors = designSystem.colors;

  // Simple form submit simulation
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    concern: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section 
      className="py-16 md:py-24"
      style={{ backgroundColor: "#F1EDE8" }} // Slightly darker/warmer cream backdrop
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Content outer grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Photo vignette showing care coordinator on warm phone call */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white max-w-lg mx-auto">
              <img 
                src={convData?.coordinatorImageUrl} 
                alt={convData?.coordinatorImageAlt}
                className="w-full h-80 md:h-[450px] object-cover" 
              />
              <div className="absolute inset-0 bg-stone-900/10 pointer-events-none" />
              
              {/* Soft floating assurance bubble */}
              <div 
                className="absolute bottom-6 left-6 right-6 p-4 rounded-xl shadow-md border bg-white/95 backdrop-blur flex items-center gap-3"
                style={{ borderColor: colors.secondary }}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs text-white" style={{ backgroundColor: colors.accent }}>
                  RN
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900">Direct Human Node Coordination</p>
                  <p className="text-[11px] text-stone-600">No automated phone trees or AI support partners.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Clean conversion form preview card */}
          <div className="lg:col-span-6 space-y-8">
            
            <div className="space-y-4 text-center lg:text-left">
              <span className="text-xs uppercase tracking-widest font-extrabold" style={{ color: colors.accent }}>
                Schedule a call
              </span>
              <h2 
                className="text-3xl md:text-5xl font-light italic leading-tight text-stone-900"
                style={{ fontFamily: designSystem.typography.fonts.display }}
              >
                {convData?.headline ?? "Let's talk through your situation."}
              </h2>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed max-w-lg">
                {convData?.subcopy ?? "No paperwork, no commitments — just a 20-minute discussion."}
              </p>
            </div>

            {/* Simulated Interactive Form Card */}
            <div 
              className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-stone-200/50"
            >
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900">Thank you so much.</h3>
                  <p className="text-sm text-stone-600 max-w-sm mx-auto">
                    Amira Vance or another Lead Coordinator will reach out to you within one business day via phone or email for a warm initial introduction.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Field 1: Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-600 block">
                      {convData?.formLabelName ?? "Your Name"}
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Maya Lin"
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:border-transparent text-sm"
                      style={{ "--tw-ring-color": colors.accent } as React.CSSProperties}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  {/* Field 2: Target parent's location */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-600 block">
                      {convData?.formLabelCity ?? "Your parent's city"}
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Portland, OR"
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:border-transparent text-sm"
                      style={{ "--tw-ring-color": colors.accent } as React.CSSProperties}
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>

                  {/* Field 3: Primary anxiety or situation detail */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-600 block">
                      {convData?.formLabelRelation ?? "What is your main care concern?"}
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:border-transparent text-sm bg-white"
                      style={{ "--tw-ring-color": colors.accent } as React.CSSProperties}
                      value={formData.concern}
                      onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                    >
                      <option value="">-- Select option --</option>
                      <option value="Distant communication gaps">Distant communication gaps</option>
                      <option value="Skeptical/Resistant parent">Skeptical/Resistant parent</option>
                      <option value="Recent hospital discharge support">Recent hospital discharge support</option>
                      <option value="General safety & check-ups">General safety & check-ups</option>
                      <option value="Other delicate reason">Other delicate reason</option>
                    </select>
                  </div>

                  {/* Form Submission Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-full text-white font-semibold text-center transition-all shadow hover:shadow-lg mt-2 flex items-center justify-center gap-2"
                    style={{ backgroundColor: colors.accent }}
                  >
                    <span>{submitting ? "Booking..." : (convData?.primaryCta ?? "Book a care consult")}</span>
                  </button>

                </form>
              )}
            </div>

            {/* Email fallbacks wrapper per plan guidelines */}
            <div className="text-center lg:text-left space-y-2">
              <span className="text-xs text-stone-500 font-medium block">
                {convData?.reassuranceEmailLabel ?? "Prefer email instead?"}
              </span>
              <a 
                href={`mailto:${siteContent.contactEmail ?? "hello@harborcirclecare.com"}?subject=Care%20Consult%20Inquiry`}
                className="inline-flex items-center gap-2 text-sm font-bold underline transition-colors"
                style={{ color: colors.accent }}
              >
                <Mail className="w-4 h-4" />
                <span>{siteContent.contactEmail ?? "hello@harborcirclecare.com"}</span>
              </a>
              <p className="text-[11px] text-stone-400">
                We respond humanly to any written message within one business day.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
