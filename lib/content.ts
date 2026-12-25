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

function driveVideoSource(fileId: string): WorkVideoSource {
  return {
    type: "drive",
    src: `https://drive.google.com/file/d/${fileId}/view`,
    poster: `https://lh3.googleusercontent.com/d/${fileId}=s1600`,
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
    duration: "[DUR]",
    video: driveVideoSource("1TWSckgaEkUYmY13K0bdRr1lksA4ZjV5m"),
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
    duration: "[DUR]",
    video: driveVideoSource("1VknMy9xIam3hH5pKxQxawLvnLaOFAaYC"),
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
    duration: "[DUR]",
    video: driveVideoSource("1XGL6P9K1H-43cM8z691N0TOc2ZFFOzw7"),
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
    duration: "[DUR]",
    video: driveVideoSource("1dv4xlYisriGkx1R05XF2hbNfw7OAbuxZ"),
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
    duration: "[DUR]",
    video: driveVideoSource("1CgPlQnbZfqaoiU79LoEPihCWiJhIfzRo"),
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
    duration: "[DUR]",
    video: driveVideoSource("14aBOTobUVmIRzz3OA6QLAlfKugMm_OMz"),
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
    duration: "[DUR]",
    video: driveVideoSource("1HvgWxBU7S1cKi8E80JR-kk_bj-YT3ZdQ"),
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
    duration: "[DUR]",
    video: driveVideoSource("1gtXHOPbGF9xk4m0fWcA43izSm_ur6eq-"),
  },
  {
    id: "short-03",
    clipCode: "SV_03",
    timecode: "00:00:44:07",
    category: "SpeedRamps",
    aspect: "9:16",
    title: "Final SpeedRamp Edit 2K",
    client: "[CLIENT]",
    role: "Sr. Video Editor",
    duration: "[DUR]",
    video: driveVideoSource("1KXSbvFHcPC-2IlQF0JEq5tO6HrchxKe9"),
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
    duration: "[DUR]",
    video: driveVideoSource("1U5oesX_gC-qQuF0IuWSeu8StWOanMYsi"),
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
    duration: "[DUR]",
    video: driveVideoSource("1328KHIxGXI1xSvh5PkdsSjB_g0KU7dGj"),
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
    duration: "[DUR]",
    video: driveVideoSource("1iiGySV193-LOpvsdQ7HebvKn-bezlvWt"),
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
      video: { type: "drive", src: "" },
    };
  });
}

function createDriveVaultClips(
  slug: string,
  prefix: string,
  categoryLabel: string,
  entries: readonly { id: string; title?: string }[]
): VaultClipItem[] {
  return entries.map((entry, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    return {
      id: `${slug}-${num}`,
      clipCode: `${prefix}_${num}`,
      title: entry.title ?? `${categoryLabel} #${num}`,
      client: "[CLIENT]",
      duration: "[DUR]",
      video: driveVideoSource(entry.id),
    };
  });
}

/**
 * Categorized 9:16 Shorts Vault sections populated from Google Drive.
 */
const MORE_SHORTS_CATEGORIES: VaultCategory[] = [
  {
    slug: "ads",
    code: "CAT 01",
    title: "Ads",
    r2Folder: "Ads",
    items: createDriveVaultClips("ads", "AD", "Ads Edit", [
      { id: "1U5oesX_gC-qQuF0IuWSeu8StWOanMYsi" },
      { id: "1myifJFD0KBevyq9-Pv0gsMc2l-JbNxvy" },
      { id: "1ULqX7S6aUEGbGxSHMeBIEdNiPaveWMIq" },
      { id: "1YUD7SSWnKCjiV8OZ4XaVVAFn8_5-ERCe" },
      { id: "19HUIp6xEntd_PPfj9mIF5F1pNsLoqg85" },
      { id: "1HavKjqiUuR74tQ9SAMjxlDzOgRXd6OqZ" },
      { id: "1VSHDbi7b46DjezUfYPCRyazbfIrWm1rw" },
    ]),
  },
  {
    slug: "advocate",
    code: "CAT 02",
    title: "Advocate",
    r2Folder: "Advocate",
    items: createDriveVaultClips("advocate", "ADV", "Advocate Edit", [
      { id: "1HvgWxBU7S1cKi8E80JR-kk_bj-YT3ZdQ", title: "Easy Divorce Final" },
      { id: "1DdUrz97WYsHN28NLebOjWKrTKnWRL1Ln" },
    ]),
  },
  {
    slug: "aesthetic",
    code: "CAT 03",
    title: "Aesthetic",
    r2Folder: "Aesthetic",
    items: createDriveVaultClips("aesthetic", "AES", "Aesthetic Edit", [
      { id: "1328KHIxGXI1xSvh5PkdsSjB_g0KU7dGj" },
      { id: "1R80pzxRai2obr-5k94w5WgKnF0yvC-Ty" },
      { id: "1bv4OWGGzk-xxJBUL3GaJysmRl_LGsnQ0" },
      { id: "10HSwt4HtUeq6jVJtYpfozWNm30nGYdNF" },
      { id: "1borKVAoH7SN8BfZhJif9rg0fLzVr-mH-" },
      { id: "1uRwbxEGqrKSdtzk9k54SxpBjjsDBEvJV" },
      { id: "1e8vJuu-cKvYuUiZIDJhJQUNWDZ7GkiWy" },
      { id: "1KCJ4vUFyzGEgM8ld9CGHgzj2vsoc052P" },
    ]),
  },
  {
    slug: "ai-story",
    code: "CAT 04",
    title: "AI Story",
    r2Folder: "AI Story",
    items: createDriveVaultClips("ai-story", "AI", "AI Story Edit", [
      { id: "1S4ivkiA14uGcQbovFz7m527Ha5HvHD_-" },
      { id: "1x_ANZQrCb7kbBGK0yDvZPnfFpeOHVIXQ" },
    ]),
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
    items: createDriveVaultClips("event", "EVT", "Event Edit", [
      { id: "1dqo-4MD7vFt4GaSyBo6VJW5TlkxWRQ4N" },
      { id: "1atj993tOquz3zY9epi5NO1BGLOv6KVRL" },
      { id: "1JadEQZprautUm1yWvNZZVzzPXxnG1hcf" },
      { id: "1y_5-zHvsWkCHK-R6iqUp9QVS7BzO7tlR" },
      { id: "1T001pYYQSWBUxXcRH_tb_0OmMnjt5YHp" },
      { id: "1QtXiI66THnWKOtx_SIy3iLWSNUtDVYh4" },
      { id: "19jYWiskfL-B1_WgFsW2dYph3Sgp6gbTv" },
      { id: "1mb3wYyh7s3M7ikHHa9AfKszXIG8cl5cB" },
      { id: "1YktbXJmcB6TGhRFzhwd5WhcaX8dx92ji" },
    ]),
  },
  {
    slug: "finance",
    code: "CAT 07",
    title: "Finance",
    r2Folder: "Finance",
    items: createDriveVaultClips("finance", "FIN", "Finance Edit", [
      { id: "1WbomYbJt_w_-IzBaXwOwYxzhmpi1g0vZ" },
      { id: "1YLfbFuVCEpHjd2m6O6Y_pSxpUVpfR7g2" },
      { id: "1PPMbQd3x2fqRXHyQsd2zSZbmRGQwSktT" },
      { id: "1aL8xTyRG4VlsRtSc3Z-uasx9xpGQE2_3" },
    ]),
  },
  {
    slug: "motion-graphics",
    code: "CAT 08",
    title: "Motion Graphics",
    r2Folder: "Motion Graphics",
    items: createDriveVaultClips("motion-graphics", "MG", "Motion Graphics Edit", [
      { id: "1iiGySV193-LOpvsdQ7HebvKn-bezlvWt" },
      { id: "1pZ8nMoLZqsf5i0VEao_mQBR6Fvls94v9" },
      { id: "1X7SFW2SC5YA-MgMK38qksFDmYBSATWgp" },
      { id: "1U1sEMK3GeQ_Ur-KVoPnR73vXW4AYz-gi" },
      { id: "17Q8KJbhcV_NidrInpt5yp_j36taK8bcP" },
    ]),
  },
  {
    slug: "speedramps",
    code: "CAT 09",
    title: "SpeedRamps",
    r2Folder: "SpeedRamps",
    items: createDriveVaultClips("speedramps", "SR", "SpeedRamp Edit", [
      { id: "1pDU4uzLfymzruKbBCKXm9tg_J28sgeIM", title: "Bison Cinematic V2" },
      { id: "1KXSbvFHcPC-2IlQF0JEq5tO6HrchxKe9", title: "Final SpeedRamp Edit 2K" },
      { id: "1gtXHOPbGF9xk4m0fWcA43izSm_ur6eq-", title: "Final SpeedRamp Reel" },
      { id: "1RQIhKqv0mBNnauPG_ANclYhjO9oD0Kg5" },
      { id: "1OuDzvuQjeRFpD5yphSXiQ4eTXmJO_yKj" },
      { id: "1GeJna9WYDJ5cTqnrIVxxB3N6Z0aeCgfl" },
      { id: "1fqz3awimYhuB2c4fTPNQvOOo__H2JWUK" },
    ]),
  },
  {
    slug: "talking-heads",
    code: "CAT 10",
    title: "Talking Heads",
    r2Folder: "Talking Heads",
    items: createDriveVaultClips("talking-heads", "TH", "Talking Head Edit", [
      { id: "1wTfdibkHJWJMhFahz8FuLRvuXVYL9xmM" },
      { id: "1Th70qsbp4iM8F5_5ToPiTt0wJPLv86xq" },
      { id: "1Yy6ao0PHAZyeBkE_w5Ut9q5I0ws3ujBF" },
      { id: "1eqoP0o_bovxscTKHUZSg8lKiVO4hZ4lJ" },
      { id: "1Ymp1B7hqaZcrHFlv4aXyWjxxo4nI_Xsw" },
      { id: "1ho6qPcO7IhU61NrjMLbdWEHjTV8Zw02O" },
    ]),
  },
  {
    slug: "ugcs",
    code: "CAT 11",
    title: "UGCs",
    r2Folder: "UGCs",
    items: createDriveVaultClips("ugcs", "UGC", "UGC Edit", [
      { id: "1gxU2tSBi3W5Ed9SY28ifVSrEJzj-ctkF" },
    ]),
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
    items: createDriveVaultClips("vlogs", "VLG", "Vlog Edit", [
      { id: "1Tw_OkqQL22S7qfNiZeoTt0sk4UhTy-vf" },
      { id: "1xAOdgEFta0tow4V4FB6bdE-6cmdI8_7t" },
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
