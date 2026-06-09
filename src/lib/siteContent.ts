export interface HeroUpdateItem {
  id: string;
  time: string;
  text: string;
}

export interface DayInTheLifeChapter {
  id: string;
  time: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  stakeholders: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProofUpdateItem {
  id: string;
  time: string;
  status: string;
  notes: string;
}

export interface LocalVignette {
  id: string;
  imageUrl: string;
  imageAlt: string;
  caption: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  description: string;
  targetAudience: string;
  location: string;
  contactEmail: string;
  servicesSummary: string;
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    todayUpdatesTitle: string;
    todayUpdates: HeroUpdateItem[];
    nextVisitLabel: string;
    nextVisitTime: string;
    nextVisitWith: string;
    heroImageUrl: string;
    heroImageAlt: string;
  };
  dayInTheLife: {
    title: string;
    subtitle: string;
    chaptersTitle: string;
    chapters: DayInTheLifeChapter[];
    summary: string;
  };
  process: {
    title: string;
    subtitle: string;
    steps: ProcessStep[];
    note: string;
    secondaryCta: string;
  };
  servicePairing: {
    title: string;
    subtitle: string;
    parentColumnTitle: string;
    parentColumnLabel: string;
    parentServices: ServiceItem[];
    childColumnTitle: string;
    childColumnLabel: string;
    childServices: ServiceItem[];
  };
  evidence: {
    title: string;
    featuredQuote: string;
    featuredQuoteAuthor: string;
    featuredQuoteDuration: string;
    coordinator: {
      name: string;
      title: string;
      bio: string;
      imageUrl: string;
      imageAlt: string;
    };
    mockup: {
      title: string;
      updates: ProofUpdateItem[];
    };
    partnersLabel: string;
    partners: string[];
  };
  localPresence: {
    headline: string;
    subheadline: string;
    metroTitle: string;
    metros: string[];
    vignettes: LocalVignette[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FAQItem[];
    sidebar: {
      title: string;
      description: string;
      ctaText: string;
    };
  };
  conversion: {
    headline: string;
    subcopy: string;
    primaryCta: string;
    reassuranceEmailLabel: string;
    formLabelName: string;
    formLabelCity: string;
    formLabelRelation: string;
    coordinatorImageUrl: string;
    coordinatorImageAlt: string;
  };
}

export const siteContent: SiteContent = {
  brandName: "HarborCircle",
  tagline: "Care at home, peace from afar.",
  description: "HarborCircle is a concierge care-coordination service for families supporting aging parents who still live at home. It combines a human care team, vetted local caregivers, and a gentle digital dashboard that keeps adult children informed about visits, medications, safety checks, and mood updates—without overwhelming seniors with tech.",
  targetAudience: "Adult children (ages 35–60) living in a different city from their aging parent, often juggling careers and kids, seeking trustworthy, hands-on help and clear visibility into day-to-day care.",
  location: "Portland, Oregon, USA (serving multiple metro areas remotely)",
  contactEmail: "hello@harborcirclecare.com",
  servicesSummary: "Care coordination, in-home caregiver scheduling, medication and appointment reminders, home safety check-ins, transportation coordination, meal and errand support, wellbeing reports for family, crisis and hospital discharge planning.",
  hero: {
    eyebrow: "For families caring from a distance.",
    headline: "Keep mom at home—and in the loop.",
    subheadline: "We coordinate trusted in-home help and send you clear, human updates—so your parent can stay where they’re happiest, and you can stop guessing from afar.",
    primaryCta: "Schedule a 20-minute care consult",
    secondaryCta: "See how HarborCircle works.",
    todayUpdatesTitle: "Today's Circle Updates",
    todayUpdates: [
      { id: "u1", time: "8:30 am", text: "Morning check-in complete" },
      { id: "u2", time: "12:00 pm", text: "Medication confirmed" },
      { id: "u3", time: "3:00 pm", text: "Short walk around the block" }
    ],
    nextVisitLabel: "Next Visit",
    nextVisitTime: "Today, 3:00 pm",
    nextVisitWith: "Rosa (Care Partner)",
    heroImageUrl: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=1200",
    heroImageAlt: "An older woman smiling warmly, sitting at a sunlit wooden kitchen table with her morning tea, feeling safe and independent at home"
  },
  dayInTheLife: {
    title: "A Day in the Life with HarborCircle",
    subtitle: "We quietly orchestrate your parent's day. Here is what is happening while you are working, travelling, or focusing on your own kids.",
    chaptersTitle: "A typical Tuesday for Elaine, 82",
    chapters: [
      {
        id: "c1",
        time: "8:00 am",
        title: "Morning hello",
        description: "Our designated Care Partner drops by to prepare hot oatmeal, check today's pill organizer, and share a warm cup of coffee while reviewing the schedule.",
        imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=600",
        imageAlt: "A caring caregiver smiling and having breakfast tea with an elderly lady sitting at a cozy table"
      },
      {
        id: "c2",
        time: "11:30 am",
        title: "Ride to appointment",
        description: "Elaine is met by a vetted, familiar driver who helps her with her coat and escorts her straight into the dentist lobby, keeping her safe from slips or stress.",
        imageUrl: "https://images.unsplash.com/photo-1581579438747-1dc8d1e0ca96?auto=format&fit=crop&q=80&w=600",
        imageAlt: "An elder getting assisted into a clean, safe local transport car with supportive assistance"
      },
      {
        id: "c3",
        time: "3:15 pm",
        title: "Walk & tea",
        description: "After a midday nap, her companion companion comes by key-in-hand. They do a leisurely loop to look at the garden roses and review her home safety paths.",
        imageUrl: "https://images.unsplash.com/photo-1620173898236-f31c287319ef?auto=format&fit=crop&q=80&w=600",
        imageAlt: "An elderly lady holding a walking tutor gently guided by a neighborly companion on a beautiful tree-lined street"
      },
      {
        id: "c4",
        time: "8:45 pm",
        title: "Evening reassurance",
        description: "Our RN Coordinator audits the day's record and fires off a neat, gentle text update to Elaine's daughter, Maya, details on mobility, spirit, and health.",
        imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600",
        imageAlt: "An adult daughter sitting down after a long day in her kitchen, checking a message on her smartphone with a sigh of absolute relief"
      }
    ],
    summary: "You see what matters, without needing to manage every detail."
  },
  process: {
    title: "Your Simple Bridge to Peace of Mind",
    subtitle: "Setting up care shouldn't feel like another job. We keep our onboarding human-led and free from complex contracts or digital confusion.",
    steps: [
      {
        id: "s1",
        stepNumber: "01",
        title: "Talk through your situation",
        description: "Connect for a slow-paced call with a dedicated coordinator. We listen to family history, current routines, and the underlying worries keeping you awake.",
        stakeholders: "Involves: You & Coordinators"
      },
      {
        id: "s2",
        stepNumber: "02",
        title: "Design a home-based plan",
        description: "We co-create a simple, plain-text plan that balances independent living and critical supports, working with your parent respectfully to gain trust.",
        stakeholders: "Involves: Your parent, You & Us"
      },
      {
        id: "s3",
        stepNumber: "03",
        title: "Activate your circle of care",
        description: "We match vetted local partners, caregivers, and scheduled checks into one organized workflow, backed by live coordinator coverage.",
        stakeholders: "Involves: Whole Care Team"
      }
    ],
    note: "Most families start with 4–6 hours of weekly support, scaling up or down as life unfolds.",
    secondaryCta: "Download a sample care plan (PDF)"
  },
  servicePairing: {
    title: "Two Perspectives, One Connected Circle",
    subtitle: "We believe in dual reassurance. Our services are split intentionally to solve both the immediate physical needs of seniors and the emotional visibility needs of distant families.",
    parentColumnTitle: "For your parent at home",
    parentColumnLabel: "NURTURING INDEPENDENCE",
    parentServices: [
      {
        id: "ps1",
        title: "Comfortable in-home visits",
        description: "Friendly companionship, easy light housekeeping, laundry assistance, and basic kitchen organization that preserves their sense of home pride.",
        iconName: "Home"
      },
      {
        id: "ps2",
        title: "Safe appointments & errands",
        description: "Reliable, hand-to-hand rides to the doctor, supermarket, or pharmacy with an assistant who remains with them for support.",
        iconName: "Calendar"
      },
      {
        id: "ps3",
        title: "Gentle medication support",
        description: "Physical pillbox setup, intelligent daily reminders, and automatic coordinate alerts when a routine script runs low.",
        iconName: "Activity"
      }
    ],
    childColumnTitle: "For you, from afar",
    childColumnLabel: "GENTLE VISIBILITY & CALM",
    childServices: [
      {
        id: "cs1",
        title: "Weekly wellbeing snapshots",
        description: "A clear, low-clutter review of your parent's mood, mobility, diet, and safety issues, compiled carefully by an RN Coordinator.",
        iconName: "Heart"
      },
      {
        id: "cs2",
        title: "Single shared schedule",
        description: "A beautifully transparent calendar accessible via any device showing past events, next visits, and caregiver details.",
        iconName: "Clock"
      },
      {
        id: "cs3",
        title: "On-call care coordination",
        description: "A single, human phone number to text or call whenever a sudden doctor report arrives, a visit needs shift, or a crisis occurs.",
        iconName: "PhoneCall"
      }
    ]
  },
  evidence: {
    title: "The Confidence of a Dedicated Professional Node",
    featuredQuote: "“I used to call three different neighbors and agencies just to find out if Dad made it to his diabetic appointments. Now I open my updates, read Amira's note, and I can finally breathe again.”",
    featuredQuoteAuthor: "Lena K.",
    featuredQuoteDuration: "Daughter of Arthur (Portland), 1 year with HarborCircle",
    coordinator: {
      name: "Amira Vance, RN",
      title: "Lead Family Care Coordinator",
      bio: "With over 12 years in geriatric care coordination, Amira specializes in transition planning and building trusting, non-intrusive relationships with skeptical seniors.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      imageAlt: "Amira Vance, a smiling professional nurse and care coordinator dressed in a friendly casual warm jacket in her welcoming studio"
    },
    mockup: {
      title: "HarborCircle Live Update View",
      updates: [
        { id: "pu1", time: "Today, 4:15 pm", status: "Visit complete with Rosa", notes: "Arthur sat on the porch for 30 min. Enjoyed a long conversation about old railroad books. mobility checked out steady on stairs." },
        { id: "pu2", time: "Today, 12:05 pm", status: "Medication confirmed", notes: "Lunch dose checked off by helper. Arthur has requested an extra prescription refill support next week." },
        { id: "pu3", time: "Yesterday, 3:00 pm", status: "Safety checklist updated", notes: "Inspected bathroom rug; replaced with non-slip backing. Smoke detector batteries certified active." }
      ]
    },
    partnersLabel: "Trusted and coordinated alongside top local resources in:",
    partners: ["Portland Geriatric Coalition", "Casacade RideAssist Network", "Oregon Senior Wellness Association", "Willamette Family Clinic"]
  },
  localPresence: {
    headline: "Close by, even when you can't be.",
    subheadline: "While our family dashboard is digital, our hands-on support is strictly neighborhood-based. We hire native coordinators who deep-know local resources.",
    metroTitle: "Active Service Corridors",
    metros: [
      "Portland Metro Area",
      "Seattle & Puget Sound",
      "San Francisco East Bay",
      "Coming in 2025: Denver Front Range"
    ],
    vignettes: [
      {
        id: "v1",
        imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=500",
        imageAlt: "Warm tea mug and checked home calendar on rustic wood table",
        caption: "Checking in after a rainy Pacific Northwest morning: warm tea, clean towels, and a quick walk to visually prove kitchen safety."
      },
      {
        id: "v2",
        imageUrl: "https://images.unsplash.com/photo-1516880711640-ef7db81be3e1?auto=format&fit=crop&q=80&w=500",
        imageAlt: "A pleasant driver helping a senior in Portland suburbs",
        caption: "Tuesday rides: the same vetted local driver, the same safe routes, and the exact friendly greeting Elaine has come to look forward to."
      }
    ]
  },
  faq: {
    title: "Addressing Your Delicate Concerns",
    subtitle: "We understand that discussing aging can bring up feelings of guilt, loss of control, and anxiety. We face these realities with honesty.",
    items: [
      {
        id: "f1",
        question: "What if my parent resists having \"strangers\" in the house?",
        answer: "This is completely normal. We never storm in with logos or uniforms. Instead, we introduce our partners as 'family coordinators' or 'home assistants' to help with light scheduling first. We build trust quietly, focusing on activities your parent enjoys like sorting historical books or drinking premium tea."
      },
      {
        id: "f2",
        question: "Can we start small and add more help later?",
        answer: "Absolutely. Many of our families start with simple wellness check-in phone calls or structured grocery drops twice a week. There are no heavy lock-in contracts. We exist to smooth the entry into receiving support, not overwhelm your family's budget."
      },
      {
        id: "f3",
        question: "How is HarborCircle different from a regular home-care agency?",
        answer: "Agency caregivers are focused entirely on physical tasks during their shift, and rarely communicate beyond a paper log. HarborCircle serves as the active oversight layer: we coordinate those agencies, handles schedules, perform safety vetting, and translates the daily details into a coherent, warm digital update for remote children."
      },
      {
        id: "f4",
        question: "How do you choose and screen caregivers?",
        answer: "Every caregiver and coordinator in our network goes through an initial background check, professional credential reviews, in-person interviews, and continuous emotional intelligence training. We look for people who demonstrate a patient, unhurried posture."
      },
      {
        id: "f5",
        question: "What happens if there's an emergency or hospitalization?",
        answer: "We jump straight to high-priority alert. Our coordinator contacts hospital discharge staff, updates your dashboard in real-time, coordinates transportation home, sets up new prescriptions, and ensures there are meals in the fridge so you do not have to fly in overnight in panic."
      }
    ],
    sidebar: {
      title: "Not sure they'll agree to help?",
      description: "Our team wrote a respectful, conversational script called 'Talking about help at home.' It helps you open the conversation with your parents without sparking defensive reactions.",
      ctaText: "Download Free Dialogue Guide"
    }
  },
  conversion: {
    headline: "Let's talk through your situation.",
    subcopy: "No heavy pressure, no commitments—just a comfortable, 20-minute conversation with a gentle HarborCircle care coordinator to map out your options.",
    primaryCta: "Book a care consult",
    reassuranceEmailLabel: "Prefer email instead?",
    formLabelName: "Your Name",
    formLabelCity: "Your parent's city",
    formLabelRelation: "What is your main care concern?",
    coordinatorImageUrl: "https://images.unsplash.com/photo-1516534775068-ba3e84589d90?auto=format&fit=crop&q=80&w=600",
    coordinatorImageAlt: "A calm care coordinator speaking softly and taking notes in a warm wooden desk workspace"
  }
};
