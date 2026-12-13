import type { NavKey } from "./navigation";
import type { ServiceKey } from "./services";

export type Locale = "en" | "am";

/** English "Our Story" copy. */
const ourStoryContent = {
  heading: "Our Story",
  tagline: "Built on Friendship. Driven by Ambition. United by Vision.",
  paragraphs: [
    "Our journey began with a friendship that has lasted almost five years, built on shared interests, similar mindsets and a common ambition for the future.",
    "From our earlier academic years, we shared an interest in business and entrepreneurship. With our future vision in mind, we intentionally pursued related academic fields to develop complementary knowledge and skills.",
    "Over time, our shared ambition grew into a common goal: combining marketing, technology and business development to create practical solutions for businesses.",
    "That vision became Triangle Digital Solutions.",
    "Today, we stand as three equal co-founders, bringing different perspectives and strengths together with one purpose: helping businesses grow through integrated digital solutions.",
  ],
  closing: "Different Minds. One Direction. A Shared Vision.",
};

/** Amharic "Our Story" copy, supplied by the client. */
const amOurStoryContent = {
  heading: "ታሪካችን",
  tagline: "ከጓደኝነት የተነሳ። በዓላማ የተቀረጸ። በጋራ ራዕይ የተገነባ።",
  paragraphs: [
    "ጉዟችን የጀመረው ከአምስት ዓመታት በፊት ነው። በጋራ ፍላጎቶች፣ በተቀራረቡ አስተሳሰቦችና በጋራ የወደፊት ምኞት የተገናኘ ጓደኝነት ከጊዜ በኋላ ወደ ትልቅ ዓላማ ያደረገ።",
    "ከትምህርት ዘመናችን ጀምሮ ለንግድና ለሥራ ፈጠራ የነበረን ፍላጎት አንድ ያደረገን ዋና ምክንያት ነበር። የወደፊት ራዕያችንን እያሰብን፣ ያንን ለማሳካት የሚያስፈልጉንን እውቀትና ክህሎቶች ለማዳበር ተስማሚ የትምህርት ዘርፎችን በጥንቃቄ መርጠን ተከታትለናል።",
    "ይህ የጋራ ምኞት ከጊዜ በኋላ ወደ ግልጽ ዓላማ ተቀየረ። የግብይት፣ የቴክኖሎጂና የንግድ ልማት እውቀታችንን በማቀናጀት፣ ለንግዶች ተግባራዊና ውጤታማ መፍትሄዎችን የምንፈጥርበትን ራዕይ በጋራ ቀረጽን።",
    "ያ ራዕይ ዛሬ ትሪያንግል ዲጂታል ሶሉሽንስ ሆኖ እውን ሆኗል።",
    "ዛሬ ሦስት እኩል መስራች አጋሮች ሆነን፣ የተለያዩ እውቀቶቻችንን፣ ክህሎቶቻችንንና አመለካከቶቻችንን በአንድ ዓላማ ሥር አሰባስበናል። ይህም ንግዶች በተቀናጁ ዲጂታል መፍትሄዎች አማካኝነት ዕድገታቸውን እንዲያፋጥኑና የተሻለ ውጤት እንዲያስመዘግቡ መርዳት ነው።",
  ],
  closing: "የተለያዩ አስተሳሰቦች። አንድ አቅጣጫ። የጋራ ራዕይ።",
};

export interface TranslationDictionary {
  nav: Record<NavKey, string> & {
    letsTalk: string;
    menuOpen: string;
    menuClose: string;
    switchToAmharic: string;
    switchToEnglish: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    baseLabel: string;
    slogan: string;
  };
  intro: {
    heading: string;
    paragraphs: string[];
    founders: {
      eyebrow: string;
      members: string[];
      roles: string[];
    };
  };
  ourStory: {
    heading: string;
    tagline: string;
    paragraphs: string[];
    closing: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    learnMore: string;
    items: Record<
      ServiceKey,
      {
        title: string;
        description: string;
        highlights: string[];
      }
    >;
  };
  whyTriangle: {
    eyebrow: string;
    headline: [string, string, string];
    intro: string[];
    differentiators: {
      number: string;
      title: string;
      description: string;
    }[];
    promise: {
      heading: string;
      statement: string;
      description: string;
    };
  };
  industries: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  cta: {
    eyebrow: string;
    headline: string;
    description: string;
    button: string;
  };
  footer: {
    description: string;
    navHeading: string;
    servicesHeading: string;
    contactHeading: string;
    locationLabel: string;
    locationValue: string;
    emailLabel: string;
    emailValue: string;
    phoneLabel: string;
    phoneValue: string;
    socialHeading: string;
    socialPlaceholder: string;
    copyright: string;
  };
  placeholderPage: {
    badge: string;
    subtitle: string;
    backHome: string;
    exploreServices: string;
  };
  ourWork: {
    eyebrow: string;
    title: string;
    description: string;
    descriptionToggle: {
      show: string;
      hide: string;
    };
    projects: {
      [key in "habteGym" | "starEduTech" | "consulting"]: {
        title: string;
        description: string;
        headline?: string;
        subtitle?: string;
        highlights?: string[];
        imageAlt: string;
      };
    };
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      industries: "Industries",
      work: "Our Work",
      contact: "Contact Us",
      letsTalk: "Let's Talk",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
      switchToAmharic: "አማርኛ",
      switchToEnglish: "EN",
    },
    hero: {
      eyebrow: "Ethiopia & International Markets",
      headline: "We Create One Solution Through Different Minds.",
      description:
        "Your Business Deserves a Stronger Digital Presence.",
      primaryCta: "Explore Our Services",
      secondaryCta: "Let's Talk",
      baseLabel: "Digital Solutions Business Group",
      slogan: "We create one solution through different minds.",
    },
    intro: {
      heading: "Who We Are",
      paragraphs: [
        "Triangle Digital Solutions is a multidisciplinary digital solutions company established to empower businesses and organizations through the integration of digital marketing, technology and strategic business solutions.",
        "We serve a diverse range of industries, including retail and wholesale, professional services, education and training, real estate and construction, hospitality and tourism, as well as startups and small businesses.",
        "By combining different marketing and technological capabilities, we develop practical, creative and result-oriented solutions that address the unique needs of each industry. Our approach focuses on helping businesses strengthen their digital presence, improve operational efficiency, connect with their target audiences and discover new opportunities for growth.",
        "At Triangle Digital Solutions, we believe that meaningful progress comes from combining different perspectives, skills and ideas. Through collaboration, innovation and strategic thinking, we turn business challenges into opportunities and ideas into effective digital solutions.",
      ],
      founders: {
        eyebrow: "Meet Our Founders",
        members: ["Ebisa Milkeso", "Fuad Ture", "Ebsa Sherif"],
        roles: [
          "Co-Founder and Technology Development Manager",
          "Co-Founder and Business Development Manager",
          "Co-Founder and Marketing Development Manager",
        ],
      },
    },
    ourStory: ourStoryContent,
    services: {
      eyebrow: "Our Services",
      title: "Five Integrated Digital Divisions.",
      description:
        "A complete digital solutions group—combining brand, content, software, automation, and mobile under one roof.",
      learnMore: "Learn More",
      items: {
        marketing: {
          title: "Digital Marketing & Branding",
          description:
            "Brand positioning, visual identity, and targeted campaigns built to attract and convert.",
          highlights: [
            "Digital growth strategy",
            "Brand identity & positioning",
            "Online ads & campaign design",
          ],
        },
        software: {
          title: "Software & Web Solutions",
          description:
            "We design and develop modern, responsive websites and custom software.",
          highlights: [
            "Corporate & business websites",
            "Custom web & business systems",
            "Scalable e-commerce platforms",
          ],
        },
        social: {
          title: "Social Media Management",
          description:
            "Consistent content creation, community engagement, and clear performance reporting.",
          highlights: [
            "Content planning & creative production",
            "Channel & community management",
            "Audience growth analytics",
          ],
        },
        automation: {
          title: "Business Automation",
          description:
            "Smart workflow tools that digitize operations, organize data, and save team hours.",
          highlights: [
            "Process & workflow automation",
            "Digital operations & data systems",
            "Custom internal business tools",
          ],
        },
        mobile: {
          title: "Mobile Application Development",
          description:
            "Intuitive Android, iOS, and cross-platform apps crafted for everyday reliability.",
          highlights: [
            "Android & iOS mobile apps",
            "Cross-platform engineering",
            "Customer & team experiences",
          ],
        },
      },
    },
    whyTriangle: {
      eyebrow: "WHY TRIANGLE DIGITAL SOLUTIONS?",
      headline: ["Different Minds.", "Integrated Solutions.", "Meaningful Growth."],
      intro: [
        "At Triangle Digital Solutions, we understand that every business has different challenges, goals and opportunities. That's why we believe in bringing marketing, technology and strategic thinking together to create solutions that make a meaningful difference.",
        "What makes us different is how we connect these capabilities. Rather than looking at marketing, technology and business development as separate functions, we approach them as interconnected elements of business success.",
      ],
      differentiators: [
        {
          number: "01",
          title: "Integrated Approach",
          description:
            "We combine digital marketing, technological development and business strategy to deliver solutions that address business needs from different perspectives.",
        },
        {
          number: "02",
          title: "Industry-Oriented Solutions",
          description:
            "We recognize that every industry operates differently. We adapt our approach to the specific needs of retail, wholesale, professional services, education, real estate, construction, hospitality, tourism and emerging businesses.",
        },
        {
          number: "03",
          title: "Strategic Thinking",
          description:
            "We don't believe in providing solutions simply for the sake of providing services. We first seek to understand the challenge, identify opportunities and develop an appropriate strategy.",
        },
        {
          number: "04",
          title: "Innovation Through Collaboration",
          description:
            "Our foundation is built on different minds, complementary skills and shared ideas. By combining our perspectives, we develop creative approaches to complex business challenges.",
        },
        {
          number: "05",
          title: "Practical and Purpose-Driven Technology",
          description:
            "We focus on developing digital solutions that serve real business purposes, improve customer experiences and support more efficient operations.",
        },
        {
          number: "06",
          title: "Commitment to Long-Term Growth",
          description:
            "Our relationship with clients goes beyond delivering a project. We aim to establish lasting professional relationships and support businesses as their needs and ambitions evolve.",
        },
      ],
      promise: {
        heading: "OUR PROMISE",
        statement:
          "We bring together the right ideas, marketing capabilities and technological solutions to help businesses move forward with confidence.",
        description:
          "At Triangle Digital Solutions, different perspectives become one direction, and different capabilities work toward one shared objective: creating meaningful business solutions.",
      },
    },
    industries: {
      eyebrow: "Industries We Serve",
      title: "Built for Growing Sectors in Ethiopia and Beyond.",
      description:
        "Our multidisciplinary capabilities are structured to support organizations across key industries.",
      note: "Industries we are equipped to serve locally and internationally.",
      items: [
        {
          title: "Retail & Wholesale",
          description:
            "E-commerce storefronts, digital campaigns, and customer loyalty systems.",
        },
        {
          title: "Education & Training",
          description:
            "Modern institutional websites, student portals, and enrollment marketing.",
        },
        {
          title: "Hospitality & Tourism",
          description:
            "Booking-ready websites, branding, and multilingual social media.",
        },
        {
          title: "Professional Services",
          description:
            "Credible corporate web presence, client acquisition, and workflow tools.",
        },
        {
          title: "Real Estate & Construction",
          description:
            "Property showcases, project branding, and inquiry management.",
        },
        {
          title: "Startups & Small Businesses",
          description:
            "Foundational branding, scalable systems, mobile apps, and automation.",
        },
      ],
    },
    process: {
      eyebrow: "Our Process",
      title: "From Idea to Impact in Five Stages.",
      description:
        "Clear collaboration from initial discovery through continuous improvement.",
      steps: [
        {
          number: "01",
          title: "Discover",
          description:
            "Understanding your goals, audience, and operational challenges.",
        },
        {
          number: "02",
          title: "Strategize",
          description:
            "Designing the right creative direction and technical architecture.",
        },
        {
          number: "03",
          title: "Build",
          description:
            "Designing, developing, and launching with quality and clarity.",
        },
        {
          number: "04",
          title: "Delivery",
          description: "Presenting the completed work.",
        },
        {
          number: "05",
          title: "Support and Growth",
          description:
            "Providing agreed support and exploring future improvements.",
        },
      ],
    },
    cta: {
      eyebrow: "Let's Get Started",
      headline: "Let's Build Something That Moves Your Business Forward.",
      description:
        "Have a business challenge or digital idea? Let's talk about how we can bring it to life.",
      button: "Start a Conversation",
    },
    footer: {
      description:
        "A digital solutions business group based in Ethiopia, combining technology, creativity, and strategy for Ethiopian and international organizations.",
      navHeading: "Navigation",
      servicesHeading: "Services",
      contactHeading: "Contact",
      locationLabel: "Location",
      locationValue: "Ethiopia",
      emailLabel: "Email",
      emailValue: "triangledigitalsolutions@gmail.com",
      phoneLabel: "Phone",
      phoneValue: "+251 92 612 6231",
      socialHeading: "Social Media",
      socialPlaceholder: "Social media channels coming soon",
      copyright: "© 2026 Triangle Digital Solutions. All rights reserved.",
    },
    placeholderPage: {
      badge: "Ready for Phase 4",
      subtitle:
        "This page is structured and ready. Full content and interactive features will be added in the next build phase.",
      backHome: "Back to Home",
      exploreServices: "Explore Services",
    },
    ourWork: {
      eyebrow: "Portfolio",
      title: "Our Work",
      description:
        "A selection of digital solutions we have designed and built for growing businesses.",
      descriptionToggle: {
        show: "Description",
        hide: "Hide Description",
      },
      projects: {
        habteGym: {
          title: "Habte Gym – Gym Management System & Website",
          description:
            "A complete digital solution designed to modernize gym operations and strengthen its online presence. Habte Gym combines a professional website with a gym management platform, helping streamline membership administration, organize daily operations, and deliver a more convenient experience for both gym owners and members.",
          highlights: [
            "Digital membership management.",
            "Gym administration and organization.",
            "Professional online presence.",
            "Improved member experience.",
          ],
          imageAlt: "Habte Gym website and gym management system homepage",
        },
        starEduTech: {
          title: "Star EduTech – Smart Education Management System",
          description:
            "A modern education management solution designed to simplify academic administration and improve communication between schools, teachers, students, and parents. Star EduTech brings essential educational activities into one organized digital platform, helping institutions manage their operations more efficiently while creating a smarter learning environment.",
          highlights: [
            "Digital academic administration.",
            "Student and teacher management.",
            "Organized educational information.",
            "Improved institutional efficiency.",
          ],
          imageAlt:
            "Star EduTech smart education management system homepage",
        },
        consulting: {
          title: "Business Consulting",
          headline:
            "5 Businesses Consulted. Countless Opportunities to Grow.",
          subtitle:
            "Empowering Businesses Through Insight and Strategy.",
          description:
            "Beyond digital solutions, we have extended our expertise to business consulting, working with 5 businesses to understand their needs, identify growth opportunities, and provide strategic insights. These experiences reflect our commitment to understanding businesses and helping them move toward smarter decisions and sustainable growth.",
          imageAlt: "Business consulting strategy session",
        },
      },
    },
  },
  am: {
    nav: {
      home: "መነሻ",
      about: "ስለ እኛ",
      services: "አገልግሎቶች",
      industries: "ዘርፎች",
      work: "ስራዎቻችን",
      contact: "አግኙን",
      letsTalk: "እንነጋገር",
      menuOpen: "የአሰሳ ዝርዝር ክፈት",
      menuClose: "የአሰሳ ዝርዝር ዝጋ",
      switchToAmharic: "አማርኛ",
      switchToEnglish: "EN",
    },
    hero: {
      eyebrow: "ኢትዮጵያ እና ዓለም አቀፍ ገበያዎች",
      headline: "በተለያዩ ሀሳቦች አንድ መፍትሄ እንፈጥራለን።",
      description: "ንግድዎ ጠንካራ የዲጂታል መገኘት ይገባዋል።",
      primaryCta: "አገልግሎቶቻችንን ይመልከቱ",
      secondaryCta: "እንነጋገር",
      baseLabel: "የዲጂታል መፍትሄዎች የንግድ ቡድን",
      slogan: "በተለያዩ ሀሳቦች አንድ መፍትሄ እንፈጥራለን።",
    },
    intro: {
      heading: "እኛ ማን ነን",
      paragraphs: [
        "ትራያንግል ዲጂታል ሶሉሽንስ ዲጂታል ማርኬቲንግን፣ ቴክኖሎጂን እና ስትራቴጂካዊ የንግድ መፍትሄዎችን በማዋሃድ ንግዶችንና ተቋማትን ለማብቃት የተቋቋመ ሁለገብ የዲጂታል መፍትሄዎች ኩባንያ ነው።",
        "ችርቻሮና ጅምላ ንግድን፣ ሙያዊ አገልግሎቶችን፣ ትምህርትና ስልጠናን፣ ሪል እስቴትና ኮንስትራክሽንን፣ መስተንግዶና ቱሪዝምን እንዲሁም አዳዲስ ጅማሬዎችንና አነስተኛ ንግዶችን ጨምሮ የተለያዩ ዘርፎችን እናገለግላለን።",
        "የተለያዩ የማርኬቲንግና የቴክኖሎጂ አቅሞችን በማጣመር የእያንዳንዱን ዘርፍ ልዩ ፍላጎት የሚመልሱ ተግባራዊ፣ ፈጠራዊ እና ውጤት ተኮር መፍትሄዎችን እናዘጋጃለን።",
        "በትራያንግል ዲጂታል ሶሉሽንስ ትርጉም ያለው እድገት የሚመጣው የተለያዩ እይታዎችን፣ ክህሎቶችንና ሀሳቦችን በማጣመር እንደሆነ እናምናለን።",
      ],
      founders: {
        eyebrow: "መስራቾቻችንን ይተዋወቁ",
        members: ["ኢቢሳ ሚልኬሶ", "ፉአድ ቱሬ", "ኢብሳ ሸሪፍ"],
        roles: [
          "ተባባሪ መስራች እና የቴክኖሎጂ ልማት ሥራ አስኪያጅ",
          "ተባባሪ መስራች እና የንግድ ልማት ሥራ አስኪያጅ",
          "ተባባሪ መስራች እና የማርኬቲንግ ልማት ሥራ አስኪያጅ",
        ],
      },
    },
    ourStory: amOurStoryContent,
    services: {
      eyebrow: "አገልግሎቶቻችን",
      title: "አምስት የተቀናጁ የዲጂታል ክፍሎች።",
      description:
        "ብራንድን፣ ይዘትን፣ ሶፍትዌርን፣ አውቶሜሽንን እና ሞባይልን በአንድ ጣሪያ ስር ያጣመረ የተሟላ የዲጂታል መፍትሄዎች ቡድን።",
      learnMore: "ተጨማሪ ይመልከቱ",
      items: {
        marketing: {
          title: "ዲጂታል ማርኬቲንግ እና ብራንዲንግ",
          description:
            "ደንበኞችን ለመሳብ እና ወደ ሽያጭ ለመቀየር የተገነቡ የብራንድ አቀማመጥ፣ የእይታ መለያ እና የታለሙ ዘመቻዎች።",
          highlights: [
            "የዲጂታል እድገት ስትራቴጂ",
            "የብራንድ መለያ እና አቀማመጥ",
            "የመስመር ላይ ማስታወቂያ እና የዘመቻ ዲዛይን",
          ],
        },
        software: {
          title: "ሶፍትዌር እና ድረ-ገጽ መፍትሄዎች",
          description: "ዘመናዊ፣ ተለዋዋጭ ድረ-ገጾችን እና ብጁ ሶፍትዌሮችን እንነድፋለን እንዲሁም እናለማለን።",
          highlights: [
            "የኮርፖሬት እና የንግድ ድረ-ገጾች",
            "ብጁ የድር እና የንግድ ሲስተሞች",
            "ሊያድጉ የሚችሉ የኢ-ኮሜርስ መድረኮች",
          ],
        },
        social: {
          title: "የማህበራዊ ሚዲያ አስተዳደር",
          description: "ተከታታይ የይዘት ፈጠራ፣ የማህበረሰብ ተሳትፎ እና ግልጽ የአፈጻጸም ሪፖርት።",
          highlights: [
            "የይዘት እቅድ እና የፈጠራ ዝግጅት",
            "የቻናል እና የማህበረሰብ አስተዳደር",
            "የታዳሚ እድገት ትንተና",
          ],
        },
        automation: {
          title: "የንግድ አውቶሜሽን",
          description:
            "የስራ ሂደቶችን ዲጂታል የሚያደርጉ፣ መረጃን የሚያደራጁ እና የቡድን ጊዜን የሚቆጥቡ ብልህ መሳሪያዎች።",
          highlights: [
            "የሂደት እና የስራ ፍሰት አውቶሜሽን",
            "ዲጂታል አሰራሮች እና የመረጃ ሲስተሞች",
            "ብጁ የውስጥ ንግድ መሳሪያዎች",
          ],
        },
        mobile: {
          title: "የሞባይል መተግበሪያ ልማት",
          description: "ለዕለታዊ አስተማማኝነት የተሰሩ አስተዋይ አንድሮይድ፣ አይኦኤስ እና ክሮስ-ፕላትፎርም አፖች።",
          highlights: [
            "አንድሮይድ እና አይኦኤስ ሞባይል አፖች",
            "ክሮስ-ፕላትፎርም ምህንድስና",
            "የደንበኛ እና የቡድን ተሞክሮዎች",
          ],
        },
      },
    },
    whyTriangle: {
      eyebrow: "ለምን ትራዥትል ዲጂታል ሶሉሽንስ?",
      headline: ["የተለያየ አስተሳሰብ።", "የጋራ መፍትሔ።", "ለውጥ የሚያመጣ እድገት።"],
      intro: [
        "በትሪያንግል ዲጂታል ሶሉሽንስ፣ እያንዳንዱ ድርጅት የራሱ የሆኑ ችግሮች፣ ዓላማዎችና የዕድገት ዕድሎች እንዳሉት እንገነዘባለን። ስለዚህ ለእያንዳንዱ ድርጅት ተገቢውን መፍትሔ ለማበጀት፣ የግብይት እውቀትን፣ የቴክኖሎጂ አቅምንና ስትራቴጂያዊ አስተሳሰብን አቀናጅተን እንሠራለን።",
        "የእኛ ልዩነት ያለው እነዚህን የተለያዩ እውቀቶችና ክህሎቶች ወደ አንድ ዓላማ በማቀናጀት ላይ ነው። ግብይትን፣ ቴክኖሎጂንና የንግድ ልማትን እንደ ተለያዩ ሥራዎች አንመለከታቸውም፤ ይልቁንም እርስ በርሳቸው የሚደጋገፉና ለንግድ ስኬት መሠረት የሚሆኑ የጋራ አቅሞች እንደሆኑ እንተገብራቸዋለን።",
      ],
      differentiators: [
        {
          number: "01",
          title: "የተቀናጀ አቀራረብ",
          description:
            "የንግድ ፍላጎቶችን ከተለያዩ አቅጣጫዎች የሚያሟሉ መፍትሄዎችን ለማቅረብ ዲጂታል ማርኬቲንግ፣ የቴክኖሎጂ ልማት እና የንግድ ስትራቴጂን እናጣምራለን።",
        },
        {
          number: "02",
          title: "ለየዘርፉ ተስማሚ የንግድ መፍትሄዎች",
          description:
            "እያንዳንዱ የንግድ ዘርፍ የራሱ የሆነ አሠራር፣ ፍላጎትና ተግዳሮት አለው። ይህንን በመረዳት፣ የምናቀርባቸውን አገልግሎቶች ከየዘርፉ ሁኔታና ፍላጎት ጋር እንዲጣጣሙ እናደርጋለን። ይህም የችርቻሮና የጅምላ ንግድን፣ የሙያ አገልግሎቶችን፣ ትምህርትን፣ የሪል እስቴትና የግንባታ ዘርፎችን፣ የሆቴልና መስተንግዶ አገልግሎቶችን፣ ቱሪዝምን እንዲሁም አዳዲስ የንግድ ተቋማትን ያካትታል።",
        },
        {
          number: "03",
          title: "ስትራቴጂያዊ አስተሳሰብ",
          description:
            "አገልግሎት ሰጥቶ መለያየት ብቻ የእኛ ዓላማ አይደለም። ከሁሉ አስቀድሞ የደንበኞቻችንን ፍላጎትና የሚያጋጥሟቸውን ችግሮች በጥልቀት እንመረምራለን። ከዚያም ያሉትን የዕድገት ዕድሎች በመለየት፣ ለሁኔታው የሚስማማውን የሥራ አቅጣጫ እንቀይሳለን።",
        },
        {
          number: "04",
          title: "በትብብር የሚመነጭ ፈጠራ",
          description:
            "የቡድናችን ጥንካሬ የተለያዩ የአስተሳሰብ አቅጣጫዎችን፣ የተለያዩ ሙያዊ ክህሎቶችንና ልዩ ልዩ ሐሳቦችን በአንድ ላይ በማቀናጀት ላይ የተመሠረተ ነው። የእያንዳንዳችንን እውቀትና አመለካከት በማጣመር፣ የንግድ ተግዳሮቶችን በተለየ እይታ እንድንመለከትና ውጤታማ የፈጠራ መፍትሄዎችን እንድናበለጽግ ያስችለናል።",
        },
        {
          number: "05",
          title: "ተግባራዊና ዓላማ ያለው ቴክኖሎጂ",
          description:
            "ቴክኖሎጂን ለቴክኖሎጂ ብለን አንጠቀምም። የንግድ ሥራን የሚያሳድጉ፣ የደንበኞችን እርካታ የሚያጎለብቱና የሥራ ሂደቶችን የበለጠ ቀልጣፋ የሚያደርጉ ዲጂታል መፍትሄዎችን በመፍጠር ላይ እናተኩራለን።",
        },
        {
          number: "06",
          title: "ለረጅም ጊዜ አጋርነት",
          description: "ከፈጸል በላይ ያለው ትልሽ ትስስር እና የተሟላ ግንዛቤ መጠንላለን።",
        },
      ],
      promise: {
        heading: "ቃል ኪዳናችን",
        statement:
          "ንግዶች በልበ ሙሉነት ወደ ስኬት እንዲራመዱ የሚያግዙ አዳዲስ ሐሳቦችን፣ የግብይት እውቀትንና ዘመኑን የዋጀ የቴክኖሎጂ መፍትሄዎችን እናቀርባለን።",
        description:
          "በትሪያንግል ዲጂታል ሶሉሽንስ፣ የተለያዩ አስተሳሰቦችን ወደ አንድ የጋራ አቅጣጫ፣ የተለያዩ ክህሎቶችንም ወደ አንድ የጋራ ዓላማ እናቀናጃለን። ይህም በእውነተኛ የንግድ ፍላጎቶች ላይ የተመሠረቱ፣ ውጤታማና ዘላቂ መፍትሄዎችን መፍጠር ነው።",
      },
    },
    industries: {
      eyebrow: "የምናገለግላቸው ዘርፎች",
      title: "በኢትዮጵያ እና ከዚያ ባለፈ ላሉ አዳጊ ዘርፎች የተገነባ።",
      description:
        "ሁለገብ አቅማችን በቁልፍ ዘርፎች ውስጥ ያሉ ድርጅቶችን ለመደገፍ የተዋቀረ ነው።",
      note: "በሀገር ውስጥ እና በዓለም አቀፍ ደረጃ ለማገልገል የተዘጋጀንባቸው ዘርፎች።",
      items: [
        {
          title: "ችርቻሮ እና ጅምላ ንግድ",
          description: "የኢ-ኮሜርስ መደብሮች፣ ዲጂታል ዘመቻዎች እና የደንበኛ ታማኝነት።",
        },
        {
          title: "ትምህርት እና ስልጠና",
          description: "ዘመናዊ የተቋም ድረ-ገጾች፣ የተማሪ መድረኮች እና የምዝገባ ማርኬቲንግ።",
        },
        {
          title: "መስተንግዶ እና ቱሪዝም",
          description: "ለቦታ ማስያዝ ዝግጁ ድረ-ገጾች፣ ብራንዲንግ እና ባለብዙ ቋንቋ ማህበራዊ ሚዲያ።",
        },
        {
          title: "ሙያዊ አገልግሎቶች",
          description: "ታማኝ የኮርፖሬት ድረ-ገጽ፣ ደንበኛ መሳቢያ እና የስራ መሳሪያዎች።",
        },
        {
          title: "ሪል እስቴት እና ኮንስትራክሽን",
          description: "የንብረት ማሳያዎች፣ የፕሮጀክት ብራንዲንግ እና የጥያቄ አስተዳደር።",
        },
        {
          title: "አዳዲስ ጅማሬዎች እና አነስተኛ ንግዶች",
          description: "መሰረታዊ ብራንዲንግ፣ አዳጊ ሲስተሞች፣ ሞባይል አፖች እና አውቶሜሽን።",
        },
      ],
    },
    process: {
      eyebrow: "የስራ ሂደታችን",
      title: "ከሀሳብ እስከ ውጤት በአምስት ደረጃዎች።",
      description: "ከመጀመሪያው ጥናት እስከ ቀጣይነት ያለው መሻሻል ግልጽ የሆነ ትብብር።",
      steps: [
        {
          number: "01",
          title: "ማጥናት (Discover)",
          description: "ግቦችዎን፣ ታዳሚዎን እና የአሰራር ተግዳሮቶችን መረዳት።",
        },
        {
          number: "02",
          title: "ማቀድ (Strategize)",
          description: "ትክክለኛውን የፈጠራ አቅጣጫ እና የቴክኒክ መዋቅር ማዘጋጀት።",
        },
        {
          number: "03",
          title: "መገንባት (Build)",
          description: "በጥራት እና በግልጽነት ዲዛይን ማድረግ፣ ማልማት እና መጀመር።",
        },
        {
          number: "04",
          title: "አቅርቦት (Delivery)",
          description: "የተጠናቀቀውን ስራ ማቅረብ።",
        },
        {
          number: "05",
          title: "ድጋፍ እና እድገት (Support and Growth)",
          description:
            "በተስማማው መሰረት ድጋፍ መስጠት እና የወደፊት መሻሻሎችን መመርመር።",
        },
      ],
    },
    cta: {
      eyebrow: "አብረን እንጀምር",
      headline: "ንግድዎን ወደፊት የሚያራምድ ሥራ በጋራ እንገንባ።",
      description:
        "የንግድ ተግዳሮት ወይም ዲጂታል ሀሳብ አለዎት? እንዴት እውን ማድረግ እንደምንችል እንነጋገር።",
      button: "ውይይት ይጀምሩ",
    },
    footer: {
      description:
        "መቀመጫውን በኢትዮጵያ ያደረገ የዲጂታል መፍትሄዎች የንግድ ቡድን፤ ለኢትዮጵያና ለዓለም አቀፍ ተቋማት ቴክኖሎጂን፣ ፈጠራን እና ስትራቴጂን ያጣምራል።",
      navHeading: "አሰሳ",
      servicesHeading: "አገልግሎቶች",
      contactHeading: "አድራሻ",
      locationLabel: "አድራሻ",
      locationValue: "ኢትዮጵያ",
      emailLabel: "ኢሜይል",
      emailValue: "triangledigitalsolutions@gmail.com",
      phoneLabel: "ስልክ",
      phoneValue: "+251 92 612 6231",
      socialHeading: "ማህበራዊ ሚዲያ",
      socialPlaceholder: "የማህበራዊ ሚዲያ አድራሻዎች ለወደፊት ተዘጋጅተዋል",
      copyright: "© 2026 ትራያንግል ዲጂታል ሶሉሽንስ። መብቱ በህግ የተጠበቀ ነው።",
    },
    placeholderPage: {
      badge: "ለምዕራፍ 4 የተዘጋጀ",
      subtitle:
        "ይህ ገጽ ተዋቅሮ ዝግጁ ሆኗል። ሙሉ ይዘቱ እና ተጨማሪ ገጽታዎቹ በሚቀጥለው የግንባታ ምዕራፍ ይካተታሉ።",
      backHome: "ወደ መነሻ ገጽ ተመለስ",
      exploreServices: "አገልግሎቶችን ይመልከቱ",
    },
    ourWork: {
      eyebrow: "ፖርትፎሊዮ",
      title: "ስራዎቻችን",
      description:
        "ለሚያድጉ ንግዶች ከነደፍናቸው እና ከገነባናቸው የዲጂታል መፍትሄዎች የተመረጡ ስራዎች።",
      descriptionToggle: {
        show: "መግለጫ",
        hide: "መግለጫን ደብቅ",
      },
      projects: {
        habteGym: {
          title: "ሀብቴ ጂም – የጂም አስተዳደር ሲስተም እና ድረ-ገጽ",
          description:
            "የጂም ሥራዎችን ዘመናዊ ለማድረግ እና የመስመር ላይ መገኘቱን ለማጠናከር የተነደፈ የተሟላ የዲጂታል መፍትሄ። ሀብቴ ጂም ሙያዊ ድረ-ገጽን ከጂም አስተዳደር መድረክ ጋር በማዋሃድ የአባልነት አስተዳደርን ቀላል ያደርጋል፣ የዕለት ተዕለት ሥራዎችን ያደራጃል፣ እንዲሁም ለጂም ባለቤቶችም ሆነ ለአባላት የበለጠ ምቹ ተሞክሮ ይሰጣል።",
          highlights: [
            "ዲጂታል የአባልነት አስተዳደር።",
            "የጂም አስተዳደር እና ሥራ አደረጃጀት።",
            "ሙያዊ የመስመር ላይ መገኘት።",
            "የተሻሻለ የአባላት ተሞክሮ።",
          ],
          imageAlt: "የሀብቴ ጂም ድረ-ገጽ እና የጂም አስተዳደር ሲስተም መነሻ ገጽ",
        },
        starEduTech: {
          title: "ስታር ኤዱቴክ – ብልህ የትምህርት አስተዳደር ሲስተም",
          description:
            "የትምህርት አስተዳደርን ቀላል ለማድረግ እና በትምህርት ቤቶች፣ በአስተማሪዎች፣ በተማሪዎች እና በወላጆች መካከል ያለውን ግንኙነት ለማሻሻል የተነደፈ ዘመናዊ የትምህርት አስተዳደር መፍትሄ። ስታር ኤዱቴክ አስፈላጊ የትምህርት እንቅስቃሴዎችን በአንድ የተደራጀ ዲጂታል መድረክ ላይ በማሰባሰብ ተቋማት ሥራቸውን በብቃት እንዲያስተዳድሩ እና ብልህ የመማሪያ አካባቢ እንዲፈጥሩ ይረዳል።",
          highlights: [
            "ዲጂታል የትምህርት አስተዳደር።",
            "የተማሪዎች እና አስተማሪዎች አስተዳደር።",
            "የተደራጀ የትምህርት መረጃ።",
            "የተሻሻለ የተቋም ብቃት።",
          ],
          imageAlt:
            "የስታር ኤዱቴክ ብልህ የትምህርት አስተዳደር ሲስተም መነሻ ገጽ",
        },
        consulting: {
          title: "የንግድ ማማከር",
          subtitle: "በእውቀትና በስትራቴጂ ንግዶችን ወደ ስኬት ማገዝ።",
          description:
            "ከዲጂታል መፍትሄዎች ባሻገር፣ ከ5 የንግድ ተቋማት ጋር በመሥራት ፍላጎታቸውንና የሚያጋጥሟቸውን ተግዳሮቶች ተረድተን፣ ያሉትን የዕድገት ዕድሎች ለይተን እንዲያውቁና ተገቢ የንግድ ስትራቴጂዎችን እንዲቀርጹ ድጋፍ አድርገናል።\n\nመርዳትህ የሥራ ልምዶች ባገኘነው ግንዛቤ፣ ንግዶች ሁኔታቸውን በተሻለ ሁኔታ እንዲረዱ፣ በትክክለኛ መረጃ ላይ የተመሠረቱ ውሳኔዎችን እንዲያሳልፉና ዘላቂ ዕድገት እንዲያስመዘግቡ ለመርዳት ያለንን ቁርጠኝነት እናሳያለን።",
          imageAlt: "የንግድ ማማከር ስትራቴጂ ስብሰባ",
        },
      },
    },
  },
};
