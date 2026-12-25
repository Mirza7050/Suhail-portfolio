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

export interface VaultClipItem {
  id: string;
  clipCode: string;
  title: string;
  client: string;
  duration: string;
  video: WorkVideoSource;
}

export interface VaultCategory {
  slug: string;
  code: string;
  title: string;
  r2Folder: string;
  items: VaultClipItem[];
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
  name: string;
  subtitle?: string;
}

export interface EditedForGroup {
  id: string;
  code: string;
  label: string;
  items: EditedForItem[];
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

const LONG_VIDEO_ITEMS: WorkItem[] = [
  {
    id: "long-01",
    clipCode: "LV_01",
    timecode: "00:01:04:08",
    category: "YouTube",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "youtube", src: "" },
  },
  {
    id: "long-02",
    clipCode: "LV_02",
    timecode: "00:02:18:02",
    category: "YouTube",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "youtube", src: "" },
  },
  {
    id: "long-03",
    clipCode: "LV_03",
    timecode: "00:04:12:15",
    category: "YouTube",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "drive", src: "" },
  },
  {
    id: "long-04",
    clipCode: "LV_04",
    timecode: "00:06:08:21",
    category: "Ads",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "mp4", src: "" },
  },
  {
    id: "long-05",
    clipCode: "LV_05",
    timecode: "00:08:44:04",
    category: "YouTube",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "youtube", src: "" },
  },
  {
    id: "long-06",
    clipCode: "LV_06",
    timecode: "00:11:19:12",
    category: "Other",
    aspect: "16:9",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "drive", src: "" },
  },
];

const SHORT_VIDEO_ITEMS: WorkItem[] = [
  {
    id: "short-01",
    clipCode: "SV_01",
    timecode: "00:00:12:04",
    category: "Reels",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "mp4", src: "" },
  },
  {
    id: "short-02",
    clipCode: "SV_02",
    timecode: "00:00:28:19",
    category: "Reels",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "youtube", src: "" },
  },
  {
    id: "short-03",
    clipCode: "SV_03",
    timecode: "00:00:44:07",
    category: "Reels",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "drive", src: "" },
  },
  {
    id: "short-04",
    clipCode: "SV_04",
    timecode: "00:00:58:14",
    category: "Ads",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "mp4", src: "" },
  },
  {
    id: "short-05",
    clipCode: "SV_05",
    timecode: "00:01:15:22",
    category: "Reels",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "youtube", src: "" },
  },
  {
    id: "short-06",
    clipCode: "SV_06",
    timecode: "00:01:32:09",
    category: "Other",
    aspect: "9:16",
    title: "[TITLE]",
    client: "[CLIENT]",
    role: "[ROLE]",
    duration: "[DUR]",
    video: { type: "drive", src: "" },
  },
];

function createVaultPlaceholders(
  slug: string,
  prefix: string,
  count = 3
): VaultClipItem[] {
  return Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    return {
      id: `${slug}-${num}`,
      clipCode: `${prefix}_${num}`,
      title: "[TITLE]",
      client: "[CLIENT]",
      duration: "[DUR]",
      video: { type: "mp4", src: "" },
    };
  });
}

/**
 * Categorized 9:16 Shorts Vault sections (ready for Cloudflare R2 video URLs/keys).
 * Populate `video.src` with either a full R2 public URL or an object key (e.g. "Ads/clip-01.mp4").
 */
const MORE_SHORTS_CATEGORIES: VaultCategory[] = [
  {
    slug: "ads",
    code: "CAT 01",
    title: "Ads",
    r2Folder: "Ads",
    items: createVaultPlaceholders("ads", "AD"),
  },
  {
    slug: "advocate",
    code: "CAT 02",
    title: "Advocate",
    r2Folder: "Advocate",
    items: createVaultPlaceholders("advocate", "ADV"),
  },
  {
    slug: "aesthetic",
    code: "CAT 03",
    title: "Aesthetic",
    r2Folder: "Aesthetic",
    items: createVaultPlaceholders("aesthetic", "AES"),
  },
  {
    slug: "ai-story",
    code: "CAT 04",
    title: "AI Story",
    r2Folder: "AI Story",
    items: createVaultPlaceholders("ai-story", "AI"),
  },
  {
    slug: "documentary",
    code: "CAT 05",
    title: "Documentary",
    r2Folder: "Documentary",
    items: createVaultPlaceholders("documentary", "DOC"),
  },
  {
    slug: "event",
    code: "CAT 06",
    title: "Event",
    r2Folder: "Event",
    items: createVaultPlaceholders("event", "EVT"),
  },
  {
    slug: "finance",
    code: "CAT 07",
    title: "Finance",
    r2Folder: "Finance",
    items: createVaultPlaceholders("finance", "FIN"),
  },
  {
    slug: "motion-graphics",
    code: "CAT 08",
    title: "Motion Graphics",
    r2Folder: "Motion Graphics",
    items: createVaultPlaceholders("motion-graphics", "MG"),
  },
  {
    slug: "speedramps",
    code: "CAT 09",
    title: "SpeedRamps",
    r2Folder: "SpeedRamps",
    items: createVaultPlaceholders("speedramps", "SR"),
  },
  {
    slug: "talking-heads",
    code: "CAT 10",
    title: "Talking Heads",
    r2Folder: "Talking Heads",
    items: createVaultPlaceholders("talking-heads", "TH"),
  },
  {
    slug: "ugcs",
    code: "CAT 11",
    title: "UGCs",
    r2Folder: "UGCs",
    items: createVaultPlaceholders("ugcs", "UGC"),
  },
  {
    slug: "ui-animations",
    code: "CAT 12",
    title: "UI Animations",
    r2Folder: "UI Animations",
    items: createVaultPlaceholders("ui-animations", "UI"),
  },
  {
    slug: "vlogs",
    code: "CAT 13",
    title: "Vlogs",
    r2Folder: "Vlogs",
    items: createVaultPlaceholders("vlogs", "VLG"),
  },
];

const EDITED_FOR_BRANDS: EditedForItem[] = [
  { id: "airtel", initials: "AT", name: "Airtel" },
  { id: "tide", initials: "TD", name: "Tide" },
  { id: "mtv-hustle", initials: "MH", name: "MTV Hustle" },
  { id: "bajaj", initials: "BJ", name: "Bajaj" },
  { id: "kohler-india", initials: "KI", name: "Kohler India" },
];

const EDITED_FOR_CREATORS: EditedForItem[] = [
  {
    id: "mohit-chauhan",
    initials: "MC",
    name: "Adv. The Mohit Chauhan",
    subtitle: "@the_mohit.chauhan",
  },
  {
    id: "taslim-ahamad",
    initials: "TA",
    name: "Adv. Taslim Ahamad",
  },
  {
    id: "smriti-dubey",
    initials: "SD",
    name: "Smriti Dubey",
    subtitle: "f/o Rippl",
  },
  {
    id: "aditya-dua",
    initials: "AD",
    name: "Aditya Dua",
    subtitle: "CEO of TECHNO ENGINEERS",
  },
  {
    id: "rishabh-gemini",
    initials: "RG",
    name: "Rishabh Gemini",
    subtitle: "of the_foodie_bae (insta)",
  },
];

const EDITED_FOR_GROUPS: EditedForGroup[] = [
  {
    id: "brands",
    code: "01",
    label: "BRANDS",
    items: EDITED_FOR_BRANDS,
  },
  {
    id: "creators",
    code: "02",
    label: "CREATORS",
    items: EDITED_FOR_CREATORS,
  },
];

export const SITE_CONTENT = {
  meta: {
    brand: "SUHAIL.EDITZZZ",
    title: "SUHAIL.EDITZZZ — Sr. Video Editor | Content Strategist",
    description:
      "Crafting high-impact edits that grab attention and drive engagement. Video editing, content strategy, corporate videos, and creative edits.",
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
    { label: "Long", href: "#long-videos" },
    { label: "Shorts", href: "#short-videos" },
    { label: "Edited For", href: "#edited-for" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "REELS • SHORTS • CORPORATE • CREATIVE",
    backdropWord: "PORTFOLIO",
    studioLines: ["KEYFRAME", "STUDIOZZZ"],
    name: "SUHAIL.EDITZZZ",
    nameLines: ["SUHAIL.", "EDITZZZ"],
    role: "Sr. Video Editor | Content Strategist",
    locationBadge: "INDIA • ENGLISH, HINDI",
    portraitSrc: "/suhail-cutout-img3619.png",
    portraitAlt: "Portrait of Sr. Video Editor Suhail",
    primaryCta: {
      label: "See my work",
      href: "#long-videos",
    },
    secondaryCta: {
      label: "Contact",
      href: "#contact",
    },
    highlights: [
      { value: "2", label: "Languages", sub: "English • Hindi" },
      { value: "3", label: "Services", sub: "Reels • Corporate • Creative" },
      { value: "4", label: "Editing Tools", sub: "Premiere • CapCut • VN • Filmora" },
    ],
  },

  stats: {
    sectionCode: "TRACK 01",
    heading: "AT A GLANCE",
    items: [
      {
        id: "years",
        value: "5+ yrs",
        label: "Experience",
        tag: "EXP",
      },
      {
        id: "projects",
        value: "200+",
        label: "Projects Delivered",
        tag: "DELIVERED",
      },
      {
        id: "clients",
        value: "50+",
        label: "Clients",
        tag: "PARTNERS",
      },
    ] satisfies StatItem[],
  },

  work: {
    comingSoonLabel: "Video coming soon",
    emptyHint:
      "Add a local MP4 path, YouTube link, or Google Drive link in lib/content.ts to play this clip.",
    longVideos: {
      sectionCode: "TRACK 02",
      heading: "BEST LONG VIDEOS",
      subheading: "6 featured widescreen edits. Click any clip to load video on demand.",
      items: LONG_VIDEO_ITEMS,
    },
    shortVideos: {
      sectionCode: "TRACK 03",
      heading: "BEST SHORT VIDEOS",
      subheading: "6 featured Reels & Shorts. Click any clip to load video on demand.",
      moreButton: {
        label: "Dont Click or u will be Amazed",
        href: "/more-shorts",
      },
      items: SHORT_VIDEO_ITEMS,
    },
    vault: {
      eyebrow: "VAULT // 13 CATEGORIES • 9:16 VERTICAL ARCHIVE",
      heading: "SHORTS VAULT",
      subheading:
        "Every short-form edit organized by genre and craft. Jump to any category from the floating bar and click any clip to load video on demand.",
      comingSoonHint:
        "Upload this clip to Cloudflare R2 and add its URL or object key in lib/content.ts.",
      categories: MORE_SHORTS_CATEGORIES,
    },
  },

  editedFor: {
    sectionCode: "TRACK 04",
    heading: "EDITED FOR",
    groups: EDITED_FOR_GROUPS,
  },

  about: {
    sectionCode: "TRACK 05",
    heading: "ABOUT THE EDITOR",
    locationLabel: "Location",
    location: "India",
    languagesLabel: "Languages",
    languages: ["English", "Hindi"],
    bioLabel: "BIO",
    bio: "Crafting high-impact edits that grab attention and drive engagement. I specialize in reels, shorts, and vertical content that tell stories fast and powerfully — but I also work across all video formats, from corporate to creative. Let’s turn your raw footage into scroll-stopping content.",
    softwareLabel: "EDITING TOOLS",
    software: ["Adobe Premiere Pro", "CapCut", "VN", "Filmora"],
  },

  services: {
    sectionCode: "TRACK 06",
    heading: "SERVICES",
    items: [
      {
        id: "service-1",
        trackCode: "V1",
        title: "Reels and Shorts",
      },
      {
        id: "service-2",
        trackCode: "V2",
        title: "Corporate videos",
      },
      {
        id: "service-3",
        trackCode: "V3",
        title: "Creative edits",
      },
    ],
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
      value: "@suhail.editzzzzz",
      href: "https://youtube.com/@suhail.editzzzzz?si=yplDfImZU9e5aFrg",
    },
    email: {
      label: "Email",
      value: "suhail.editzzz@gmail.com",
      href: "suhail.editzzz@gmail.com",
    },
    whatsapp: {
      label: "WhatsApp",
      value: "+91 8743823011",
      href: "https://wa.me/918743823011",
    },
  },
} as const;
