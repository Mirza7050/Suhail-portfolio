export type WorkCategory = string;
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

function r2VideoSource(basePath: string): WorkVideoSource {
  return {
    type: "mp4",
    src: `${basePath}.mp4`,
    poster: `${basePath}.jpg`,
  };
}

const LONG_VIDEO_ITEMS: WorkItem[] = [
  {
    id: "long-01",
    clipCode: "LV_01",
    timecode: "00:01:04:08",
    category: "AI Visual Story",
    aspect: "16:9",
    title: "AI Visual Story — Content Creator",
    client: "Hemang",
    role: "Sr. Video Editor",
    duration: "11:00",
    video: r2VideoSource("long-videos/lv-01"),
  },
  {
    id: "long-02",
    clipCode: "LV_02",
    timecode: "00:02:18:02",
    category: "Documentary",
    aspect: "16:9",
    title: "Documentary — Content Creator",
    client: "Robin",
    role: "Sr. Video Editor",
    duration: "03:17",
    video: r2VideoSource("long-videos/lv-02"),
  },
  {
    id: "long-03",
    clipCode: "LV_03",
    timecode: "00:04:12:15",
    category: "Documentary",
    aspect: "16:9",
    title: "Documentary — Adv. Influencer",
    client: "The Mohit Chauhan",
    role: "Sr. Video Editor",
    duration: "03:37",
    video: r2VideoSource("long-videos/lv-03"),
  },
  {
    id: "long-04",
    clipCode: "LV_04",
    timecode: "00:06:08:21",
    category: "SpeedRamp",
    aspect: "16:9",
    title: "SpeedRamp — Real Estate Business",
    client: "Loft",
    role: "Sr. Video Editor",
    duration: "00:42",
    video: r2VideoSource("long-videos/lv-04"),
  },
  {
    id: "long-05",
    clipCode: "LV_05",
    timecode: "00:08:44:04",
    category: "UI Animations",
    aspect: "16:9",
    title: "UI Animations — SaaS",
    client: "Anand f/o Lead go CRM",
    role: "Sr. Video Editor",
    duration: "00:49",
    video: r2VideoSource("long-videos/lv-05"),
  },
  {
    id: "long-06",
    clipCode: "LV_06",
    timecode: "00:11:19:12",
    category: "Vlog",
    aspect: "16:9",
    title: "Vlog — Vlogger",
    client: "Harsh Kanchal",
    role: "Sr. Video Editor",
    duration: "15:12",
    video: r2VideoSource("long-videos/lv-06"),
  },
];

const SHORT_VIDEO_ITEMS: WorkItem[] = [
  {
    id: "short-01",
    clipCode: "SV_01",
    timecode: "00:00:12:04",
    category: "Advocate",
    aspect: "9:16",
    title: "Easy Divorce Final",
    client: "[CLIENT]",
    role: "Sr. Video Editor",
    duration: "00:46",
    video: r2VideoSource("short-videos/advocate/advocate-01"),
  },
  {
    id: "short-02",
    clipCode: "SV_02",
    timecode: "00:00:28:19",
    category: "SpeedRamps",
    aspect: "9:16",
    title: "Final SpeedRamp Reel",
    client: "[CLIENT]",
    role: "Sr. Video Editor",
    duration: "00:06",
    video: r2VideoSource("short-videos/speedramps/speedramps-03"),
  },
  {
    id: "short-03",
    clipCode: "SV_03",
    timecode: "00:00:44:07",
    category: "SpeedRamps",
    aspect: "9:16",
    title: "Bison Cinematic V2",
    client: "[CLIENT]",
    role: "Sr. Video Editor",
    duration: "00:16",
    video: r2VideoSource("short-videos/speedramps/speedramps-01"),
  },
  {
    id: "short-04",
    clipCode: "SV_04",
    timecode: "00:00:58:14",
    category: "Ads",
    aspect: "9:16",
    title: "Ads Edit #01",
    client: "[CLIENT]",
    role: "Sr. Video Editor",
    duration: "00:45",
    video: r2VideoSource("short-videos/ads/ads-01"),
  },
  {
    id: "short-05",
    clipCode: "SV_05",
    timecode: "00:01:15:22",
    category: "Aesthetic",
    aspect: "9:16",
    title: "Aesthetic Edit #01",
    client: "[CLIENT]",
    role: "Sr. Video Editor",
    duration: "00:17",
    video: r2VideoSource("short-videos/aesthetic/aesthetic-01"),
  },
  {
    id: "short-06",
    clipCode: "SV_06",
    timecode: "00:01:32:09",
    category: "Motion Graphics",
    aspect: "9:16",
    title: "Motion Graphics Edit #01",
    client: "[CLIENT]",
    role: "Sr. Video Editor",
    duration: "00:37",
    video: r2VideoSource("short-videos/motion-graphics/motion-graphics-01"),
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

function createR2VaultClips(
  slug: string,
  prefix: string,
  categoryLabel: string,
  entries: readonly { duration: string; title?: string }[]
): VaultClipItem[] {
  return entries.map((entry, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const itemId = `${slug}-${num}`;
    return {
      id: itemId,
      clipCode: `${prefix}_${num}`,
      title: entry.title ?? `${categoryLabel} #${num}`,
      client: "[CLIENT]",
      duration: entry.duration,
      video: r2VideoSource(`short-videos/${slug}/${itemId}`),
    };
  });
}

/**
 * Categorized 9:16 Shorts Vault sections hosted on Cloudflare R2.
 */
const MORE_SHORTS_CATEGORIES: VaultCategory[] = [
  {
    slug: "ads",
    code: "CAT 01",
    title: "Ads",
    r2Folder: "short-videos/ads",
    items: createR2VaultClips("ads", "AD", "Ads Edit", [
      { duration: "00:45" },
      { duration: "00:50" },
      { duration: "00:57" },
      { duration: "00:34" },
      { duration: "00:37" },
      { duration: "00:37" },
      { duration: "01:30" },
    ]),
  },
  {
    slug: "advocate",
    code: "CAT 02",
    title: "Advocate",
    r2Folder: "short-videos/advocate",
    items: createR2VaultClips("advocate", "ADV", "Advocate Edit", [
      { duration: "00:46", title: "Easy Divorce Final" },
      { duration: "01:01" },
    ]),
  },
  {
    slug: "aesthetic",
    code: "CAT 03",
    title: "Aesthetic",
    r2Folder: "short-videos/aesthetic",
    items: createR2VaultClips("aesthetic", "AES", "Aesthetic Edit", [
      { duration: "00:17" },
      { duration: "00:20" },
      { duration: "00:36" },
      { duration: "00:21" },
      { duration: "00:39" },
      { duration: "00:37" },
      { duration: "00:58" },
      { duration: "00:35" },
    ]),
  },
  {
    slug: "ai-story",
    code: "CAT 04",
    title: "AI Story",
    r2Folder: "short-videos/ai-story",
    items: createR2VaultClips("ai-story", "AI", "AI Story Edit", [
      { duration: "00:35" },
      { duration: "00:38" },
    ]),
  },
  {
    slug: "documentary",
    code: "CAT 05",
    title: "Documentary",
    r2Folder: "short-videos/documentary",
    items: createVaultPlaceholders("documentary", "DOC"),
  },
  {
    slug: "event",
    code: "CAT 06",
    title: "Event",
    r2Folder: "short-videos/event",
    items: createR2VaultClips("event", "EVT", "Event Edit", [
      { duration: "00:35" },
      { duration: "00:17" },
      { duration: "00:27" },
      { duration: "00:38" },
      { duration: "00:38" },
      { duration: "00:28" },
      { duration: "01:07" },
      { duration: "00:49" },
      { duration: "00:39" },
    ]),
  },
  {
    slug: "finance",
    code: "CAT 07",
    title: "Finance",
    r2Folder: "short-videos/finance",
    items: createR2VaultClips("finance", "FIN", "Finance Edit", [
      { duration: "02:01" },
      { duration: "01:58" },
      { duration: "01:46" },
    ]),
  },
  {
    slug: "motion-graphics",
    code: "CAT 08",
    title: "Motion Graphics",
    r2Folder: "short-videos/motion-graphics",
    items: createR2VaultClips("motion-graphics", "MG", "Motion Graphics Edit", [
      { duration: "00:37" },
      { duration: "01:30" },
      { duration: "00:29" },
      { duration: "00:56" },
    ]),
  },
  {
    slug: "speedramps",
    code: "CAT 09",
    title: "SpeedRamps",
    r2Folder: "short-videos/speedramps",
    items: createR2VaultClips("speedramps", "SR", "SpeedRamp Edit", [
      { duration: "00:16", title: "Bison Cinematic V2" },
      { duration: "00:13", title: "Final SpeedRamp Edit 2K" },
      { duration: "00:06", title: "Final SpeedRamp Reel" },
      { duration: "00:19" },
      { duration: "00:12" },
      { duration: "00:13" },
      { duration: "00:10" },
    ]),
  },
  {
    slug: "talking-heads",
    code: "CAT 10",
    title: "Talking Heads",
    r2Folder: "short-videos/talking-heads",
    items: createR2VaultClips("talking-heads", "TH", "Talking Head Edit", [
      { duration: "01:05" },
      { duration: "03:00" },
      { duration: "01:17" },
      { duration: "01:29" },
      { duration: "01:33" },
      { duration: "00:44" },
    ]),
  },
  {
    slug: "ugcs",
    code: "CAT 11",
    title: "UGCs",
    r2Folder: "short-videos/ugcs",
    items: createR2VaultClips("ugcs", "UGC", "UGC Edit", [
      { duration: "01:09" },
    ]),
  },
  {
    slug: "ui-animations",
    code: "CAT 12",
    title: "UI Animations",
    r2Folder: "short-videos/ui-animations",
    items: createVaultPlaceholders("ui-animations", "UI"),
  },
  {
    slug: "vlogs",
    code: "CAT 13",
    title: "Vlogs",
    r2Folder: "short-videos/vlogs",
    items: createR2VaultClips("vlogs", "VLG", "Vlog Edit", [
      { duration: "01:12" },
      { duration: "00:12" },
    ]),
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
    { label: "Clients", href: "#edited-for" },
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
    portraitSrc: "/suhail-hero-studio.png",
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
    emptyHint: "Add a video URL in lib/content.ts to play this clip.",
    longVideos: {
      sectionCode: "TRACK 02",
      heading: "BEST LONG VIDEOS",
      subheading: "6 featured widescreen edits. Tap any clip to play inline.",
      items: LONG_VIDEO_ITEMS,
    },
    shortVideos: {
      sectionCode: "TRACK 03",
      heading: "BEST SHORT VIDEOS",
      subheading: "6 featured Reels & Shorts. Tap any clip to play inline.",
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
        "Every short-form edit organized by genre and craft. Jump to any category from the floating bar and tap any clip to play inline.",
      comingSoonHint: "Add a video URL in lib/content.ts to play this clip.",
      categories: MORE_SHORTS_CATEGORIES,
    },
  },

  editedFor: {
    sectionCode: "TRACK 04",
    heading: "CLIENTS",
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
