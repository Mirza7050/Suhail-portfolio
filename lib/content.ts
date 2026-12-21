export type WorkCategory = "Reels" | "YouTube" | "Ads" | "Other";
export type VideoSourceType = "mp4" | "youtube" | "drive";
export type AspectRatio = "9:16" | "16:9";

export interface WorkVideoSource {
  /** Choose "mp4" for a local file in /public (e.g. "/videos/reel-1.mp4"), "youtube" for YouTube URL/ID, or "drive" for Google Drive link/ID */
  type: VideoSourceType;
  /** Leave empty ("") while placeholder is active — video only loads on click when populated */
  src: string;
  /** Optional poster image path in /public (e.g. "/thumbs/reel-1.jpg") */
  poster?: string;
}

export interface WorkItem {
  id: string;
  clipCode: string;
  timecode: string;
  category: WorkCategory;
  aspect: AspectRatio;
  title: string;
  client: string;
  role: string;
  duration: string;
  video: WorkVideoSource;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  tag: string;
}

export interface EditedForItem {
  id: string;
  initials: string;
  /** Optional logo path in /public (e.g. "/logos/mohit.png") — initials circle shows until added */
  logoSrc?: string;
  name?: string;
  handle: string;
}

export interface ServiceItem {
  id: string;
  trackCode: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TestimonialItem {
  id: string;
  clipCode: string;
  quote: string;
  clientName: string;
  clientRole: string;
}

const WORK_ITEMS: WorkItem[] = [
  {
    id: "clip-01",
    clipCode: "CL_01",
    timecode: "00:00:12:04",
    category: "Reels",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: {
      type: "mp4",
      src: "",
    },
  },
  {
    id: "clip-02",
    clipCode: "CL_02",
    timecode: "00:00:28:19",
    category: "Reels",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: {
      type: "youtube",
      src: "",
    },
  },
  {
    id: "clip-03",
    clipCode: "CL_03",
    timecode: "00:01:04:08",
    category: "YouTube",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: {
      type: "youtube",
      src: "",
    },
  },
  {
    id: "clip-04",
    clipCode: "CL_04",
    timecode: "00:01:47:15",
    category: "YouTube",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: {
      type: "drive",
      src: "",
    },
  },
  {
    id: "clip-05",
    clipCode: "CL_05",
    timecode: "00:02:18:02",
    category: "Ads",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: {
      type: "mp4",
      src: "",
    },
  },
  {
    id: "clip-06",
    clipCode: "CL_06",
    timecode: "00:02:51:21",
    category: "Other",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: {
      type: "drive",
      src: "",
    },
  },
];

const EDITED_FOR_ITEMS: EditedForItem[] = [
  {
    id: "mohit-chauhan",
    initials: "MC",
    name: "Mohit Chauhan",
    handle: "@the_mohit.chauhan",
  },
  {
    id: "skyhighmusic",
    initials: "SH",
    handle: "@skyhighmusic.official",
  },
  {
    id: "editvo",
    initials: "EV",
    handle: "@editvo",
  },
  {
    id: "truthontrack",
    initials: "TT",
    handle: "@truthontrack",
  },
];

export const SITE_CONTENT = {
  meta: {
    brand: "SUHAIL.EDITZZZ",
    brandTag: "REEL // 26",
    title: "SUHAIL.EDITZZZ — Video Editor | Reels & Shorts Specialist",
    description:
      "Crafting high-impact edits that grab attention and drive engagement. Reels, shorts, corporate videos, and creative edits.",
    totalTimelineLabel: "01:00:00",
    copyright: "© 2026 SUHAIL.EDITZZZ. ALL RIGHTS RESERVED.",
  },

  loader: {
    filename: "SUHAIL_PORTFOLIO_MASTER.MP4",
    spec: "H.264 • 4K • 24 FPS • REC.709",
    statusLabel: "RENDERING SEQUENCE",
    readyLabel: "SEQUENCE READY",
    skipLabel: "Skip",
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "Edited For", href: "#edited-for" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "REELS • SHORTS • CORPORATE • CREATIVE",
    statusPill: "REEL MASTER • 24FPS",
    backdropWord: "PORTFOLIO",
    greeting: "Hello, I’m",
    name: "SUHAIL.EDITZZZ",
    role: "Video Editor | Reels & Shorts Specialist",
    locationBadge: "INDIA • ENGLISH, HINDI",
    portraitSrc: "/suhail-cutout.png",
    portraitAlt: "Portrait of video editor Suhail",
    backgroundSrc: "/red-gradient-bg.jpg",
    primaryCta: {
      label: "See my work",
      href: "#work",
    },
    secondaryCta: {
      label: "Contact",
      href: "#contact",
    },
    /** Factual highlights matching the real info provided in About & Services */
    highlights: [
      { value: "2", label: "Languages", sub: "English • Hindi" },
      { value: "4", label: "Editing Tools", sub: "Premiere • CapCut • VN • Filmora" },
      { value: "3", label: "Services", sub: "Reels • Corporate • Creative" },
    ],
    viewfinderLabels: {
      topLeft: "CAM A • 24FPS",
      topRight: "ISO 800 • 1/48",
      bottomLeft: "16:9 / 9:16 MASTER",
    },
  },

  stats: {
    sectionCode: "TRACK 01",
    heading: "AT A GLANCE",
    items: [
      {
        id: "years",
        value: "[YEARS]",
        label: "Years Editing",
        tag: "EXP",
      },
      {
        id: "projects",
        value: "[PROJECTS]",
        label: "Projects Cut",
        tag: "DELIVERED",
      },
      {
        id: "clients",
        value: "[CLIENTS]",
        label: "Clients Served",
        tag: "PARTNERS",
      },
    ] satisfies StatItem[],
  },

  work: {
    sectionCode: "TRACK 02",
    heading: "SELECTED WORK",
    subheading: "Filter by format. Click any clip to preview or load media on demand.",
    comingSoonLabel: "Video coming soon",
    emptyHint:
      "Add a local MP4 path, YouTube link, or Google Drive link in lib/content.ts to play this clip.",
    tabs: ["All", "Reels", "YouTube", "Ads", "Other"] as const,
    items: WORK_ITEMS,
  },

  editedFor: {
    sectionCode: "TRACK 03",
    heading: "EDITED FOR",
    items: EDITED_FOR_ITEMS,
  },

  about: {
    sectionCode: "TRACK 04",
    heading: "ABOUT THE EDITOR",
    locationLabel: "Location",
    location: "India",
    languagesLabel: "Languages",
    languages: ["English", "Hindi"],
    bioLabel: "BIO",
    bio: "Crafting high-impact edits that grab attention and drive engagement. I specialize in reels, shorts, and vertical content that tell stories fast and powerfully — but I also work across all video formats, from corporate to creative. Let’s turn your raw footage into scroll-stopping content.",
    softwareLabel: "EDITING TOOLS",
    software: ["Adobe Premiere Pro", "CapCut", "VN", "Filmora"],
    skillsLabel: "SKILLS",
    skills: [
      "[SKILLS]",
      "[SKILL 2]",
      "[SKILL 3]",
      "[SKILL 4]",
      "[SKILL 5]",
      "[SKILL 6]",
    ],
  },

  services: {
    sectionCode: "TRACK 05",
    heading: "SERVICES",
    items: [
      {
        id: "service-1",
        trackCode: "V1",
        title: "Reels and Shorts",
        description: "[DESCRIPTION]",
        deliverable: "[DELIVERABLE]",
      },
      {
        id: "service-2",
        trackCode: "V2",
        title: "Corporate videos",
        description: "[DESCRIPTION]",
        deliverable: "[DELIVERABLE]",
      },
      {
        id: "service-3",
        trackCode: "V3",
        title: "Creative edits",
        description: "[DESCRIPTION]",
        deliverable: "[DELIVERABLE]",
      },
    ] satisfies ServiceItem[],
  },

  testimonials: {
    sectionCode: "TRACK 06",
    heading: "CLIENT NOTES",
    items: [
      {
        id: "testimonial-1",
        clipCode: "NOTE_01",
        quote: "[QUOTE]",
        clientName: "[CLIENT NAME]",
        clientRole: "[CLIENT ROLE]",
      },
      {
        id: "testimonial-2",
        clipCode: "NOTE_02",
        quote: "[QUOTE]",
        clientName: "[CLIENT NAME]",
        clientRole: "[CLIENT ROLE]",
      },
    ] satisfies TestimonialItem[],
  },

  contact: {
    sectionCode: "TRACK 07",
    heading: "LET'S CUT",
    headingAccent: "YOUR NEXT PROJECT",
    subheading: "Available for Reels, Shorts, corporate videos, and creative edits.",
    phone: {
      label: "Phone",
      value: "+91 8743823011",
      href: "tel:+918743823011",
    },
    instagram: {
      label: "Instagram",
      handle: "@suhail.editzzz",
      url: "https://www.instagram.com/suhail.editzzz/",
    },
    youtube: {
      label: "YouTube",
      value: "[YOUTUBE LINK]",
      /** Replace with your YouTube channel URL when ready */
      href: "",
    },
    email: {
      label: "Email",
      value: "[EMAIL]",
      /** Replace with your real email address (without mailto:) when ready */
      href: "",
    },
    whatsapp: {
      label: "WhatsApp",
      value: "[WHATSAPP]",
      /** Replace with full international link e.g. "https://wa.me/918743823011" when ready */
      href: "",
    },
  },
} as const;
