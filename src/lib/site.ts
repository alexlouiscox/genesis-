/**
 * Site copy and contact.
 */

export const site = {
  name: "Alexander Cox",
  url: "https://www.alexandercox.site",
  slogan: "Investment · Consulting · Finance",
  email: "alex.louis.cox@gmail.com",
  displayName: "Alexander Cox",
  phone: "07834620819",
  phoneHref: "tel:+447834620819",
  emailProviders: [
    {
      label: "Outlook",
      href: "https://outlook.live.com/mail/0/deeplink/compose?to=alex.louis.cox@gmail.com",
      external: true,
    },
    {
      label: "Gmail",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=alex.louis.cox@gmail.com",
      external: true,
    },
    {
      label: "Yahoo Mail",
      href: "https://compose.mail.yahoo.com/?to=alex.louis.cox@gmail.com",
      external: true,
    },
    {
      label: "AOL",
      href: "https://mail.aol.com/webmail-std/en-us/compose?to=alex.louis.cox@gmail.com",
      external: true,
    },
  ],
  // Public profile URL — not linkedin.com/feed/
  linkedin: "https://www.linkedin.com/in/alexander-cox-058597338/",
  downloadsHref: "/downloads",
  downloads: [
    {
      label: "Entrepreneurial Finance & Intellectual Property",
      href: "/downloads/entrepreneurial-finance-report.pdf",
      fileName: "Entrepreneurial-Finance-Intellectual-Property-Report.pdf",
    },
    {
      label: "Business and the Natural Environment",
      href: "/downloads/business-and-the-natural-environment.pdf",
      fileName: "Business-and-the-Natural-Environment.pdf",
    },
    {
      label: "Dissertation",
      href: "/downloads/dissertation.pdf",
      fileName: "Dissertation.pdf",
    },
  ],
  hero: {
    videoSrc: "/hero.mp4",
    posterSrc: "/hero-poster.jpg",
    logoSrc: "/kinectid-video-logo.png",
  },
  headings: {
    intro: "About me",
    occupation: "Current Occupation",
    experience: "Professional experience",
    education: "Standout education achievements",
    study: "Self-directed study",
  },
  educationNote: "Full copies of the report, essay and dissertation are available to",
  intro: [
    "I've learned to look at a business from two sides. My degree in Accounting & Management at the University of Bath (2:1) taught me how to analyse a business: read its accounts, test its strategy and compare it with its competitors. My professional experience taught me what sits behind the accounts: the everyday costs, pressures and trade-offs that shape real decisions. Having learned both, I can see what the numbers say, and then ask the right questions about what's driving them.",
    "I'm at my best in the detail, whether that's company research, due diligence or root-cause analysis. I take the time to understand each task properly before turning my findings into a clear recommendation which I can defend. I always welcome feedback, and use it to make each piece of work stronger than the last.",
    "Simply put, I want to know how a business makes its money, and how it could make more. That's why I'm looking to build a career in consultancy or equity, and I'd love to develop this interest further at a company like yours. If you think I'd be a good fit, please get in touch.",
  ],
  occupation: {
    heading:
      "The Old Truman Brewery | Estates Assistant | London, Shoreditch | November 2026 – Present",
    summary:
      "Managing agent for a portfolio of 34 residential properties, covering tenant relations, maintenance and lettings.",
    bullets: [
      {
        label: "Diagnosis and problem solving:",
        text: "Investigate property issues, often unfamiliar ones, to establish the root cause, then turn the findings into a clear brief for the internal team or contractors.",
      },
      {
        label: "Prioritisation and project management:",
        text: "Decide which repairs and improvements take priority, then schedule the work around urgency, tenant access, and the availability of our internal team and contractors.",
      },
      {
        label: "Stakeholder management:",
        text: "Main point of contact between tenants, landlords and letting agents across all 34 residential properties. Typical work includes resolving tenants' problems, overseeing move-ins and move-outs, and liaising with letting agents and landlords on new lets.",
      },
      {
        label: "Rental valuation:",
        text: "Carry out occasional rental valuation checks, comparing our properties with similar ones nearby to assess whether our rents are in line with the market.",
      },
      {
        label: "Commercial exposure:",
        text: "When capacity allows, support the management of larger commercial spaces across the estate.",
      },
    ],
  },
  experience: {
    kinectid: {
      heading:
        "Kinectid | Multi Role | London | September 2022 – August 2026",
      stats: [
        { value: "40+", label: "installations" },
        { value: "20+", label: "jobs analysed" },
      ],
      bullets: [
        {
          label: "On site:",
          text: "Worked across 40+ solar PV and air source heat pump installations for commercial and residential clients, including the projects shown above.",
        },
        {
          label: "Operations:",
          text: "Briefly managed grid connection (DNO) and MCS certification applications, and helped streamline how engineers report on-site data, improving the accuracy and speed of submissions.",
        },
        {
          label: "Internal finance project:",
          text: "Investigated the sources of the company's losses. This involved designing sampling techniques to match on-site receipts against what was quoted. The task also required me to build methods to estimate missing data where records have gaps, drawing on first-hand knowledge of how engineers work on site.",
        },
      ],
      tags: [
        "Data reconciliation",
        "Cost analysis",
        "Process improvement",
        "Commercial awareness",
        "Working to tight deadlines",
      ],
    },
    olive: {
      heading:
        "The Real Olive Company | Sales & Data Analyst Intern | Bristol | July 2025",
      stats: [
        { value: "150+", label: "accounts analysed" },
        { value: "30", label: "high-volume opportunities identified" },
      ],
      bullets: [
        {
          label: "Data & segmentation:",
          text: "Extracted ordering data from the company's CRM into Excel and applied a pre-defined segmentation framework, investigating which products accounts with different profiles were ordering, and why.",
        },
        {
          label: "Outcome:",
          text: "Identified 30 high-volume accounts for the sales team to contact, each with a tailored recommendation. Some had stopped ordering altogether, while others weren't yet stocking ranges that were performing well with similar businesses, making them strong candidates for a trial-stock strategy. Presented findings to the sales and marketing team in a weekly meeting.",
        },
      ],
      tags: [
        "CRM data extraction",
        "Excel",
        "Customer segmentation",
        "Sales analysis",
        "Presenting findings",
      ],
    },
    cloudcustom: {
      heading: "Cloudcustom | Trainee Consultant | Remote | August – September 2023",
      summary:
        "A B2B lead generation agency, booking sales meetings on behalf of tech and marketing clients.",
      bullets: [
        "Trained in structured outbound calling techniques, including scripting and tonality.",
        "Hit my targets for meetings booked for the CEO through targeted outreach and lead qualification.",
      ],
    },
  },
  education: [
    {
      title: "Entrepreneurial Finance and Intellectual Property",
      body: "Conducted a full venture capital due diligence report on Spring Broth, a live crowdcube investment case. Report included: market sizing, valuation modelling, cap table analysis and return scenario forecasting. (Reference: Dimo Dimov)",
      achievement: "86%",
      result: undefined,
    },
    {
      title: "Business and the Natural Environment",
      body: "Assessed whether National Grid is close to achieving genuine sustainability, focusing on organisational tools, management practices and strategic choices.",
      achievement: "3rd place, PRME undergraduate essay competition",
      result: "75%",
    },
    {
      title: "Dissertation",
      body: "Focused on whether BYD's incumbent competitive advantage transfers to the German market, including the construction of a weighted composite index, with consideration to macroeconomic themes such as trade tariffs and industrial policy.",
      achievement: "71%",
      result: undefined,
    },
  ],
  study: {
    paragraph:
      "Ongoing study of value investing in the tradition of Benjamin Graham and Warren Buffett. Key texts: The Intelligent Investor (Graham), Warren Buffett and the Interpretation of Financial Statements (Mary Buffett & David Clark), The Essays of Warren Buffett (Buffett & Cunningham).",
    bullets: [
      "Built an automated Excel stock screener to filter listed companies against value-investing criteria.",
      "Built an AI model that condenses lengthy company filings into focused briefs, structured around the principles I've learnt through self-directed study.",
    ],
  },
} as const;
