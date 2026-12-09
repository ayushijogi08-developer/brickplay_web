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
    cardRenderTitle: string;
    cardBlueprintTitle: string;
    cardIsoTitle: string;
  };
  home: {
    aboutHeading1: string;
    aboutHeading2: string;
    aboutBody: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    projectsHeading: string;
    projectsSubcopy: string;
    featuredEyebrow: string;
    featuredSubtitle: string;
    featuredSolarTitle: string;
    featuredSolarBody: string;
    featuredCarpetTitle: string;
    featuredCarpetBody: string;
    featuredCta: string;
    whyHeading: string;
    whyHint: string;
    updatesHeading: string;
    updatesSubcopy: string;
    viewAllUpdates: string;
    ongoingProgressLabel: string;
    completeLabel: string;
  };
  projectFacts: {
    eyebrow: string;
    heading: string;
    builderNote: string;
    floors: string;
    totalFlats: string;
    flatsPerFloor: string;
    twoBhkCount: string;
    threeBhkCount: string;
    carpetRange: string;
    lifts: string;
    parking: string;
    plotArea: string;
    possession: string;
    reraPlaceholder: string;
    bookSiteVisit: string;
    viewFloorPlans: string;
    downloadAndBook: string;
    allProjects: string;
    constructionProgress: string;
    completePercent: string;
    seeTimeline: string;
    otherProjects: string;
  };
  forms: {
    planVisitHeading: string;
    planVisitSubcopy: string;
    bookingContact: string;
    chatWhatsapp: string;
    fullName: string;
    namePlaceholder: string;
    phoneNumber: string;
    phonePlaceholder: string;
    emailOptional: string;
    projectInterest: string;
    preferredUnit: string;
    messageLabel: string;
    messageOptional: string;
    messagePlaceholder: string;
    sendWhatsapp: string;
    bookVisitCta: string;
    whatsappDesk: string;
    recordedTitle: string;
    recordedSubcopy: string;
    sendFollowup: string;
    popupBlockedHint: string;
    openWhatsappNow: string;
    copyMessage: string;
    copied: string;
    submitAnother: string;
    errName: string;
    errPhone: string;
    errEmail: string;
    errMessage: string;
    errVisitDate: string;
  };
  footer: {
    tagline: string;
    description: string;
    navigationTitle: string;
    portfolioTitle: string;
    officeTitle: string;
    demoNote: string;
    allRights: string;
    mahareraFooter: string;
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
 * Bilingual EN / MR dictionary persisted across routes via LocaleProvider.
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
      cardRenderTitle: "Anandam-2 Elevation Render",
      cardBlueprintTitle: "Vastu Floor Plate",
      cardIsoTitle: "3D Isometric View",
    },
    home: {
      aboutHeading1: "Built in Akola,",
      aboutHeading2: "brick by honest brick.",
      aboutBody:
        "Bricksplay Developers is an Akola-based residential builder focused on calm, livable apartment communities. Over the past decade across local neighborhoods, from Anandam-1 to our newest solar-ready developments, we have prioritized daylight, Vastu clarity, and sound structural engineering over loud facades.",
      visionTitle: "Vision",
      visionBody:
        "To set a dependable benchmark for sustainable, energy-wise urban living across Akola.",
      missionTitle: "Mission",
      missionBody:
        "Deliver transparent documentation, first-class materials, and homes designed around real family routines.",
      projectsHeading: "Our Developments",
      projectsSubcopy:
        "Completed homes, active sites, and upcoming residences across Akola—each planned from first principles.",
      featuredEyebrow: "Ongoing Akola Landmark",
      featuredSubtitle: "Premium 2BHK and 3BHK, Gorakshan Road, Akola",
      featuredSolarTitle: "First in Akola with 10 kW Solar",
      featuredSolarBody:
        "10 kW for common areas plus 3–4 kW solar provision for individual flats.",
      featuredCarpetTitle: "775 & 1240 sq.ft. Carpet",
      featuredCarpetBody:
        "Vastu-compliant floor plates on a 9 m wide road in Nityanand Nagar.",
      featuredCta: "View Floor Plans & Specs",
      whyHeading: "Why Bricksplay",
      whyHint: "Scroll or drag across our 6 commitments →",
      updatesHeading: "On Site in Akola",
      updatesSubcopy:
        "Monthly progress logs across active and upcoming developments.",
      viewAllUpdates: "View all updates",
      ongoingProgressLabel: "Construction Progress",
      completeLabel: "Complete",
    },
    projectFacts: {
      eyebrow: "Verified Specifications Summary",
      heading: "Project at a Glance",
      builderNote:
        "Note: Floor & total unit counts subject to builder confirmation",
      floors: "Building Structure",
      totalFlats: "Total Residences",
      flatsPerFloor: "Flats per Floor",
      twoBhkCount: "2BHK Units",
      threeBhkCount: "3BHK Units",
      carpetRange: "Carpet Area Range",
      lifts: "Passenger Lift",
      parking: "Parking Provision",
      plotArea: "Plot & Road",
      possession: "Possession Target",
      reraPlaceholder: "MahaRERA number to be added",
      bookSiteVisit: "Book a Site Visit",
      viewFloorPlans: "View Floor Plans",
      downloadAndBook: "Download Brochure & Book a Site Visit",
      allProjects: "All Projects",
      constructionProgress: "Construction Progress",
      completePercent: "Complete",
      seeTimeline: "See timeline",
      otherProjects: "Other Bricksplay Developments",
    },
    forms: {
      planVisitHeading: "Plan your visit.",
      planVisitSubcopy:
        "Speak directly with our Akola team to schedule a site walkthrough, inspect floor plans, or check unit availability.",
      bookingContact: "Booking Contact",
      chatWhatsapp: "Chat on WhatsApp",
      fullName: "Full Name",
      namePlaceholder: "Your full name",
      phoneNumber: "Phone Number",
      phonePlaceholder: "10-digit mobile number",
      emailOptional: "Email (Optional)",
      projectInterest: "Project Interest",
      preferredUnit: "Preferred Configuration",
      messageLabel: "Message",
      messageOptional: "Message (Optional)",
      messagePlaceholder: "Preferred unit type, visit day, or questions...",
      sendWhatsapp: "Send via WhatsApp",
      bookVisitCta: "Book a Site Visit",
      whatsappDesk: "WhatsApp Desk",
      recordedTitle: "Enquiry Recorded",
      recordedSubcopy:
        "Your enquiry has been saved. Our Akola booking desk will contact you shortly.",
      sendFollowup: "Open WhatsApp with Prefilled Details",
      popupBlockedHint:
        "Your browser blocked the automatic WhatsApp tab. Use the button below or copy the message:",
      openWhatsappNow: "Open WhatsApp Chat Now",
      copyMessage: "Copy Message",
      copied: "Copied",
      submitAnother: "Send another enquiry",
      errName: "Please enter your full name (at least 2 characters).",
      errPhone: "Please enter a valid 10-digit Indian mobile number.",
      errEmail: "Please enter a valid email address or leave blank.",
      errMessage: "Please add a short message (at least 5 characters).",
      errVisitDate: "Please select a preferred visit date.",
    },
    footer: {
      tagline: "We value your dreams.",
      description:
        "Residential builders rooted in Akola, Maharashtra. Every project is planned for lasting structure, daylight, and honest craft.",
      navigationTitle: "Navigation",
      portfolioTitle: "Projects Portfolio",
      officeTitle: "Booking & Office",
      demoNote:
        "Note: Placeholder photography marked \"Sample photo\" and indicative availability will be replaced with site photographs prior to launch.",
      allRights: "All rights reserved.",
      mahareraFooter: "MahaRERA & Legal",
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
      portfolioLabel: "प्रकल्प संग्रह",
      cardRenderTitle: "आनंदम-२ दर्शनी रचना",
      cardBlueprintTitle: "वास्तु फ्लोअर प्लॅन",
      cardIsoTitle: "३डी आयसोमेट्रिक दृश्य",
    },
    home: {
      aboutHeading1: "अकोल्यात घडवलेले,",
      aboutHeading2: "विश्वासू बांधकाम.",
      aboutBody:
        "ब्रिक्सप्ले डेव्हलपर्स हे अकोल्यातील कुटुंबकेंद्रित गृहनिर्माण विकासक आहेत. आनंदम-१ पासून ते सौरऊर्जेवर आधारित नवीन प्रकल्पांपर्यंत आम्ही नैसर्गिक प्रकाश, वास्तु स्पष्टता आणि भक्कम आरसीसी बांधकामास प्राधान्य दिले आहे.",
      visionTitle: "दृष्टीकोन",
      visionBody:
        "अकोल्यात शाश्वत, ऊर्जासक्षम आणि आधुनिक शहरी राहणीमानाचा विश्वासार्ह मानदंड प्रस्थापित करणे.",
      missionTitle: "ध्येय",
      missionBody:
        "पारदर्शक कागदपत्रे, प्रथम दर्जाचे बांधकाम साहित्य आणि कुटुंबाच्या गरजेनुसार विचारपूर्वक घरे देणे.",
      projectsHeading: "आमचे प्रकल्प",
      projectsSubcopy:
        "अकोल्यातील पूर्ण झालेली घरे, सुरू असलेले बांधकाम आणि आगामी निवासी प्रकल्प.",
      featuredEyebrow: "सुरू असलेला अकोला प्रकल्प",
      featuredSubtitle: "प्रीमियम २ व ३ बीएचके, गोरक्षण रोड, अकोला",
      featuredSolarTitle: "अकोल्यात प्रथमच १० kW सोलार सुविधा",
      featuredSolarBody:
        "सामान्य सुविधांसाठी १० kW सोलार आणि प्रत्येक फ्लॅटसाठी ३–४ kW सोलारची तरतूद.",
      featuredCarpetTitle: "७७५ व १२४० चौ.फू. कार्पेट क्षेत्र",
      featuredCarpetBody:
        "नित्यानंद नगरमध्ये ९ मीटर रुंद रस्त्यावर वास्तुशास्त्रानुसार प्रशस्त फ्लॅट्स.",
      featuredCta: "फ्लोअर प्लॅन व तपशील पहा",
      whyHeading: "ब्रिक्सप्ले का निवडावे",
      whyHint: "आमची ६ प्रमुख वैशिष्ट्ये स्क्रोल किंवा स्वाइप करून पहा →",
      updatesHeading: "अकोला साईट अपडेट्स",
      updatesSubcopy:
        "सुरू असलेल्या आणि आगामी प्रकल्पांची टप्प्याटप्प्याने बांधकाम प्रगती.",
      viewAllUpdates: "सर्व अपडेट्स पहा",
      ongoingProgressLabel: "बांधकाम प्रगती",
      completeLabel: "पूर्ण",
    },
    projectFacts: {
      eyebrow: "प्रकल्प तपशील सारांश",
      heading: "एका दृष्टिक्षेपात प्रकल्प",
      builderNote: "टीप: मजले व एकूण फ्लॅट संख्या बिल्डर पुष्टीनंतर अंतिम होईल",
      floors: "इमारतीची रचना",
      totalFlats: "एकूण फ्लॅट्स",
      flatsPerFloor: "प्रति मजला फ्लॅट्स",
      twoBhkCount: "२ बीएचके घरे",
      threeBhkCount: "३ बीएचके घरे",
      carpetRange: "कार्पेट क्षेत्रफळ",
      lifts: "पॅसेंजर लिफ्ट",
      parking: "पार्किंग व्यवस्था",
      plotArea: "भूखंड व रस्ता",
      possession: "ताबा कालावधी",
      reraPlaceholder: "महारेरा नोंदणी क्रमांक लवकरच जोडला जाईल",
      bookSiteVisit: "साईट व्हिजिट बुक करा",
      viewFloorPlans: "फ्लोअर प्लॅन्स पहा",
      downloadAndBook: "माहितीपत्रक डाउनलोड व साईट व्हिजिट",
      allProjects: "सर्व प्रकल्प",
      constructionProgress: "बांधकाम प्रगती",
      completePercent: "पूर्ण",
      seeTimeline: "बांधकाम टप्पे पहा",
      otherProjects: "ब्रिक्सप्लेचे इतर प्रकल्प",
    },
    forms: {
      planVisitHeading: "भेट निश्चित करा.",
      planVisitSubcopy:
        "साईट पाहणी, फ्लोअर प्लॅन्स आणि फ्लॅट उपलब्धतेसाठी आमच्या अकोला कार्यालयाशी थेट संपर्क साधा.",
      bookingContact: "बुकिंग संपर्क",
      chatWhatsapp: "व्हॉट्सअॅपवर संवाद साधा",
      fullName: "पूर्ण नाव",
      namePlaceholder: "तुमचे पूर्ण नाव लिहा",
      phoneNumber: "मोबाईल क्रमांक",
      phonePlaceholder: "१० अंकी मोबाईल नंबर",
      emailOptional: "ईमेल (ऐच्छिक)",
      projectInterest: "प्रकल्प निवडा",
      preferredUnit: "आवडता फ्लॅट प्रकार",
      messageLabel: "संदेश",
      messageOptional: "संदेश (ऐच्छिक)",
      messagePlaceholder: "फ्लॅट प्रकार, भेटीचा दिवस किंवा प्रश्न लिहा...",
      sendWhatsapp: "व्हॉट्सअॅपवर पाठवा",
      bookVisitCta: "साईट व्हिजिट बुक करा",
      whatsappDesk: "व्हॉट्सअॅप डेस्क",
      recordedTitle: "चौकशी नोंदवली गेली",
      recordedSubcopy:
        "तुमची माहिती जतन झाली आहे. आमचे अकोला बुकिंग कार्यालय लवकरच संपर्क करेल.",
      sendFollowup: "पूर्वभरित व्हॉट्सअॅप संदेश उघडा",
      popupBlockedHint:
        "तुमच्या ब्राउझरने आपोआप व्हॉट्सअॅप टॅब थांबवला आहे. खालील बटण दाबा किंवा संदेश कॉपी करा:",
      openWhatsappNow: "आता व्हॉट्सअॅप उघडा",
      copyMessage: "संदेश कॉपी करा",
      copied: "कॉपी झाले",
      submitAnother: "नवीन चौकशी पाठवा",
      errName: "कृपया तुमचे पूर्ण नाव लिहा (किमान २ अक्षरे).",
      errPhone: "कृपया वैध १० अंकी भारतीय मोबाईल नंबर लिहा.",
      errEmail: "कृपया वैध ईमेल लिहा किंवा रिकामा सोडा.",
      errMessage: "कृपया किमान ५ अक्षरांचा छोटा संदेश लिहा.",
      errVisitDate: "कृपया साईट व्हिजिटसाठी तारीख निवडा.",
    },
    footer: {
      tagline: "आम्ही तुमच्या स्वप्नांना मोल देतो.",
      description:
        "अकोला, महाराष्ट्र येथील विश्वासार्ह गृहनिर्माण विकासक. प्रत्येक प्रकल्प भक्कम रचना, नैसर्गिक प्रकाश आणि प्रामाणिक कामावर आधारित आहे.",
      navigationTitle: "विभाग",
      portfolioTitle: "प्रकल्प सूची",
      officeTitle: "बुकिंग व कार्यालय",
      demoNote:
        "टीप: \"Sample photo\" चिन्हांकित छायाचित्रे व नमुना उपलब्धता ही तात्पुरती असून प्रत्यक्ष साईट फोटो उपलब्ध झाल्यावर बदलली जातील.",
      allRights: "सर्व हक्क राखीव.",
      mahareraFooter: "महारेरा व कायदेशीर",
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
