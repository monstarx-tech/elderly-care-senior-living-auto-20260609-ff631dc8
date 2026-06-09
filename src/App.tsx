import React, { useState } from "react";
import { siteContent } from "./lib/siteContent";
import { designSystem } from "./lib/designSystem";

// Sections imports
import { NarrativeHero } from "./components/sections/hero-harbor-asymmetric";
import { ChapteredDayInTheLife } from "./components/sections/chaptered-day-in-the-life";
import { BridgeThreeStepPath } from "./components/sections/bridge-three-step-path";
import { DualAudienceCareGrid } from "./components/sections/dual-audience-care-grid";
import { LayeredProofPanel } from "./components/sections/layered-proof-panel";
import { MapAndHomeVignettes } from "./components/sections/map-and-home-vignettes";
import { ConcernBasedFaqAccordion } from "./components/sections/concern-based-faq-accordion";
import { GentleConsultInvitation } from "./components/sections/gentle-consult-invitation";

// Icons 
import { Anchor, Menu, X, Heart, ShieldAlert, BadgeCheck, FileCheck2, ArrowUpRight } from "lucide-react";

export default function App() {
  const colors = designSystem.colors;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState<string | null>(null);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const handleOpenModal = (type: string) => {
    setShowModal(type);
  };

  const handleCloseModal = () => {
    setShowModal(null);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-amber-200" style={{ backgroundColor: colors.bg, color: colors.text }}>
      
      {/* GLOBAL BANNER REASSURANCE */}
      <div 
        className="text-white text-center py-2 px-4 text-xs font-semibold tracking-wide flex items-center justify-center gap-2"
        style={{ backgroundColor: colors.text }}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Serving Distant Families with Certified Portland & Northwest Networks.</span>
      </div>

      {/* HEADER NAVIGATION STYLE: Top-aligned, centered logo with two flanking nav clusters */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-stone-200/60 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-20 flex items-center justify-between">
            
            {/* Left Nav Cluster (Desktop) */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold opacity-90">
              <button 
                onClick={() => scrollToSection("story")} 
                className="hover:text-cyan-800 transition-colors py-2"
              >
                Day-in-the-Life
              </button>
              <button 
                onClick={() => scrollToSection("process")} 
                className="hover:text-cyan-800 transition-colors py-2"
              >
                How it Works
              </button>
              <button 
                onClick={() => scrollToSection("services")} 
                className="hover:text-cyan-800 transition-colors py-2"
              >
                Services
              </button>
            </nav>

            {/* Centered Logo visual brand */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: colors.accent }}
              >
                {/* Custom circular care representation anchor icon */}
                <Anchor className="w-5 h-5 text-amber-250 animate-pulse" style={{ animationDuration: '4s' }} />
              </div>
              <div>
                <span 
                  className="text-2xl font-bold tracking-tight block"
                  style={{ fontFamily: designSystem.typography.fonts.display, color: colors.text }}
                >
                  {siteContent.brandName}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#D9B07C] font-bold block -mt-1.5">
                  {siteContent.tagline}
                </span>
              </div>
            </div>

            {/* Right Nav Cluster & Primary CTA (Desktop) */}
            <div className="hidden md:flex items-center gap-6">
              <nav className="flex items-center gap-6 text-sm font-semibold opacity-90">
                <button 
                  onClick={() => scrollToSection("evidence")} 
                  className="hover:text-cyan-800 transition-colors py-2"
                >
                  Family Reviews
                </button>
                <button 
                  onClick={() => scrollToSection("faq")} 
                  className="hover:text-cyan-800 transition-colors py-2"
                >
                  Anxeity FAQs
                </button>
              </nav>

              <button
                onClick={() => scrollToSection("contact")}
                className="inline-block text-xs uppercase tracking-widest px-6 py-3 rounded-full font-bold text-white shadow hover:shadow-md transition-all duration-300"
                style={{ backgroundColor: colors.accent }}
              >
                Talk Through Your Situation
              </button>
            </div>

            {/* Mobile Hamburger toggle */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-stone-100"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Slide-down Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 p-6 space-y-4">
            <button 
              onClick={() => scrollToSection("story")} 
              className="block w-full text-left font-bold text-lg border-b border-stone-100 pb-2 text-stone-800"
            >
              ➔ A Day in the Life
            </button>
            <button 
              onClick={() => scrollToSection("process")} 
              className="block w-full text-left font-bold text-lg border-b border-stone-100 pb-2 text-stone-800"
            >
              ➔ How it Works
            </button>
            <button 
              onClick={() => scrollToSection("services")} 
              className="block w-full text-left font-bold text-lg border-b border-stone-100 pb-2 text-stone-800"
            >
              ➔ Services for Parents & You
            </button>
            <button 
              onClick={() => scrollToSection("evidence")} 
              className="block w-full text-left font-bold text-lg border-b border-stone-100 pb-2 text-stone-800"
            >
              ➔ Evidence & Coordinator Profiles
            </button>
            <button 
              onClick={() => scrollToSection("faq")} 
              className="block w-full text-left font-bold text-lg border-b border-stone-100 pb-2 text-stone-800"
            >
              ➔ Anxiety FAQ
            </button>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToSection("contact");
              }}
              className="w-full py-4 text-center rounded-full text-white font-bold block"
              style={{ backgroundColor: colors.accent }}
            >
              Talk Through Your Situation
            </button>
          </div>
        )}
      </header>

      {/* BODY SECTIONS COMPOSITION IN SECTIONPLAN ORDER */}
      <main className="flex-1">
        
        {/* Section 1: Narrative Hero */}
        <div id="hero">
          <NarrativeHero 
            onCtaClick={() => scrollToSection("contact")}
            onSecondaryClick={() => scrollToSection("story")}
          />
        </div>

        {/* Section 2: Day-in-the-Life Story Chapter flow */}
        <div id="story">
          <ChapteredDayInTheLife />
        </div>

        {/* Section 3: Process Explainer */}
        <div id="process">
          <BridgeThreeStepPath 
            onPlanDownloadClick={() => handleOpenModal("plan-pdf")}
          />
        </div>

        {/* Section 4: Dual Service Pairing */}
        <div id="services">
          <DualAudienceCareGrid />
        </div>

        {/* Section 5: Layered Proof Panel & Quote */}
        <div id="evidence">
          <LayeredProofPanel />
        </div>

        {/* Section 6: Map & Home Vignettes */}
        <div id="local">
          <MapAndHomeVignettes />
        </div>

        {/* Section 7: Concern Based Accordion */}
        <div id="faq">
          <ConcernBasedFaqAccordion 
            onGuideDownloadClick={() => handleOpenModal("dialogue-guide")}
          />
        </div>

        {/* Section 8: Conversion Finale */}
        <div id="contact">
          <GentleConsultInvitation />
        </div>

      </main>

      {/* DUAL PURPOSE RESOURCE DOWNLOADS MODAL (LOW-PRESSURE DESIGN DIRECTIVE) */}
      {showModal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full border border-stone-200 shadow-xl space-y-6">
            
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                <FileCheck2 className="w-5 h-5 text-amber-700" />
              </div>
              <button 
                onClick={handleCloseModal}
                className="p-1 rounded-full hover:bg-stone-100 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {showModal === "plan-pdf" ? (
              <div className="space-y-4">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#D9B07C]">
                  RESOURCE DOWNLOAD
                </span>
                <h3 className="text-2xl font-light italic font-display text-stone-900">
                  Sample Home-Based Support Plan (PDF)
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  See how we construct weekly routines, coordinate driver drops, and detail medication constraints in a plain-text document easy for seniors and children.
                </p>
                <div className="bg-stone-50 p-4 rounded-xl space-y-2 border border-stone-200 text-xs">
                  <p className="font-bold text-stone-800">📂 Includes:</p>
                  <ul className="list-disc pl-4 space-y-1 text-stone-600">
                    <li>Example 6-hour support schedule mapping</li>
                    <li>Private communication dashboard layout</li>
                    <li>Discharge risk mitigation playbook</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#D9B07C]">
                  DIALOGUE GUIDE
                </span>
                <h3 className="text-2xl font-light italic font-display text-stone-900">
                  "Talking About Help at Home" Script
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  A gentle, empathetic roadmap tailored for remote children to raise assistance concepts without exciting parent defensiveness or guilt.
                </p>
                <div className="bg-stone-50 p-4 rounded-xl space-y-2 border border-stone-200 text-xs">
                  <p className="font-bold text-stone-800">📂 Focus Chapters:</p>
                  <ul className="list-disc pl-4 space-y-1 text-stone-600">
                    <li>How to frame caregivers as "personal assistants"</li>
                    <li>Phrases to avoid (eg. "You are not safe anymore")</li>
                    <li>Ways to suggest a temporary 2-week trial period</li>
                  </ul>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <a
                href={`mailto:${siteContent.contactEmail}?subject=Requesting%20Resource%20-${showModal}`}
                className="w-full py-3.5 block text-center rounded-full font-bold text-stone-900 bg-amber-400 hover:bg-amber-300 transition-colors text-sm"
              >
                Send Free Copy to My Email
              </a>
              <button
                onClick={handleCloseModal}
                className="w-full text-center text-xs font-semibold text-stone-500 underline"
              >
                Let me read on the site instead
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#1C2730] text-stone-300 py-16 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 font-normal text-sm">
            
            {/* Column 1: Brand Info */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-cyan-800 text-white font-bold">
                  H
                </div>
                <span className="text-xl font-bold font-display text-white">{siteContent.brandName}</span>
              </div>
              <p className="text-stone-400 max-w-sm leading-relaxed text-xs">
                {siteContent.description}
              </p>
              <p className="text-[11px] text-stone-500 italic">
                A calm harbor for your family, safeguarding dignity through thoughtful human orchestration.
              </p>
            </div>

            {/* Column 2: Navigation Helpers */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#D9B07C]">CONCIERGE FLOWS</h4>
              <ul className="space-y-2.5 text-xs text-stone-400">
                <li><button onClick={() => scrollToSection("story")} className="hover:text-white transition-colors">Tuesday Elaine Log</button></li>
                <li><button onClick={() => scrollToSection("process")} className="hover:text-white transition-colors">Onboarding Bridge</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Parent Services List</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Distant Visibility Consoles</button></li>
              </ul>
            </div>

            {/* Column 3: Contact specifics */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-teal-400">LOCAL CONTACT</h4>
              <p className="text-stone-400 text-xs leading-relaxed">
                Headquarters:<br />
                {siteContent.location}<br />
                Direct Email: {siteContent.contactEmail}
              </p>
              <div className="pt-2 text-xs font-semibold text-emerald-400">
                ● Coordinators Online Now
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Harbor statement */}
          <div className="mt-12 pt-8 border-t border-stone-850 text-center md:flex md:items-center md:justify-between text-xs text-stone-500">
            <p>
              © {new Date().getFullYear()} {siteContent.brandName} Care Systems LLC. All rights preserved with extreme privacy rules.
            </p>
            <p className="mt-2 md:mt-0 italic flex items-center justify-center gap-1">
              <span>Made with love for elders in the Pacific Northwest</span>
              <Heart className="w-3 h-3 fill-rose-600 text-rose-600" />
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
