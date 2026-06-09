export const designSystem = {
  colors: {
    bg: "#F6F3EF",
    text: "#1C2730",
    accent: "#2C6F82",
    secondary: "#D9B07C",
    cardBg: "#FFFFFF",
    mutedBg: "#EFECE7",
    accentLight: "rgba(44, 111, 130, 0.08)",
    secondaryLight: "rgba(217, 176, 124, 0.15)"
  },
  typography: {
    fonts: {
      display: "'Cormorant Garamond', Georgia, serif",
      body: "'Nunito', system-ui, sans-serif"
    },
    sizes: {
      eyebrow: "tracking-wider text-xs font-semibold uppercase opacity-90",
      headlineHero: "font-display text-4xl md:text-5xl lg:text-6xl font-light italic leading-tight",
      sectionHeader: "font-display text-3xl md:text-4xl lg:text-5xl font-light text-[#1C2730]",
      cardTitle: "font-display text-xl md:text-2xl font-semibold text-[#1C2730]",
      bodyText: "font-body text-base md:text-lg leading-relaxed text-opacity-95"
    }
  },
  spacing: {
    padding: {
      section: "py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto",
      card: "p-6 md:p-8"
    },
    gaps: {
      grid: "gap-8 md:gap-12",
      stack: "space-y-6 md:space-y-8"
    }
  },
  shapes: {
    roundedCard: "rounded-2xl",
    shadowSoft: "shadow-[0_8px_30px_rgb(28,39,48,0.04)]",
    shadowHover: "hover:shadow-[0_12px_40px_rgb(28,39,48,0.08)] transition-all duration-300"
  }
};
