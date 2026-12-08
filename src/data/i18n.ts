export type Locale = "en" | "mr";

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    projects: string;
    updates: string;
    gallery: string;
    contact: string;
    enquire: string;
    disclosures: string;
  };
  status: {
    upcoming: string;
    ongoing: string;
    completed: string;
    all: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    portfolioLabel: string;
  };
  common: {
    viewProject: string;
    callPrefix: string;
    whatsapp: string;
    planVisit: string;
    knowMore: string;
  };
}

/**
 * Bilingual EN / MR dictionary.
 * EDIT: Have a native Marathi copyeditor review the `mr` strings before launch.
 */
export const DICTIONARY: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      updates: "Updates",
      gallery: "Gallery",
      contact: "Contact",
      enquire: "Enquire",
      disclosures: "MahaRERA & Legal",
    },
    status: {
      upcoming: "Upcoming",
      ongoing: "Ongoing",
      completed: "Completed",
      all: "All",
    },
    hero: {
      eyebrow: "Bricksplay Developers — Akola, Maharashtra",
      line1: "We value",
      line2: "your dreams.",
      subcopy:
        "Thoughtful, Vastu-compliant residential buildings crafted with honest materials and lasting structure across Akola.",
      primaryCta: "View our projects",
      secondaryCta: "Talk to us",
      portfolioLabel: "Portfolio",
    },
    common: {
      viewProject: "View Project",
      callPrefix: "Call",
      whatsapp: "WhatsApp",
      planVisit: "Plan your visit.",
      knowMore: "Know more about us",
    },
  },
  mr: {
    nav: {
      home: "मुख्यपृष्ठ",
      about: "आमच्याविषयी",
      projects: "प्रकल्प",
      updates: "बांधकाम प्रगती",
      gallery: "गॅलरी",
      contact: "संपर्क",
      enquire: "चौकशी करा",
      disclosures: "महारेरा व कायदेशीर",
    },
    status: {
      upcoming: "आगामी",
      ongoing: "सुरू असलेला",
      completed: "पूर्ण",
      all: "सर्व",
    },
    hero: {
      eyebrow: "ब्रिक्सप्ले डेव्हलपर्स — अकोला, महाराष्ट्र",
      line1: "आम्ही तुमच्या स्वप्नांना",
      line2: "मोल देतो.",
      subcopy:
        "अकोल्यात दर्जेदार साहित्य, वास्तुशास्त्रानुसार रचना आणि भक्कम बांधकामासह घडवलेली निवासस्थाने.",
      primaryCta: "प्रकल्प पहा",
      secondaryCta: "आमच्याशी बोला",
      portfolioLabel: "प्रकल्प",
    },
    common: {
      viewProject: "प्रकल्प पहा",
      callPrefix: "कॉल करा",
      whatsapp: "व्हॉट्सअॅप",
      planVisit: "भेट निश्चित करा.",
      knowMore: "आमच्याबद्दल अधिक जाणून घ्या",
    },
  },
};
