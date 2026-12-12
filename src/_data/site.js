// Global site settings. Override the public URL with SITE_URL at build time if the domain changes.
export default {
  title: "Singularity Review",
  description: "AI news, research, and analysis",
  url: (process.env.SITE_URL || "https://singularityreview.com").replace(/\/$/, ""),
  // Firebase default hostnames that should send readers to the canonical domain.
  legacyHosts: ["singularity-review.web.app", "singularity-review.firebaseapp.com"],
  language: "en",
  updated: "2026-10-10T17:45:21.964Z",
  analytics: {
    GA4_ID: 'G-J3LMTMP4VN',
    CLARITY_ID: 'XXXXXXX',
    CLOUDFLARE_BEACON_TOKEN: 'e405ec1a865b4ff4a5990cf7f53967a0',
  },
  adsense: {
    // Empty client disables every ad slot and the loader in the default build.
    client: "",
    // Publisher id for the AdSense detection meta tag and the always-on loader in the base layout. Ad slots stay off while client is empty.
    verificationMeta: "ca-pub-3478045513744031",
    preview: process.env.ADSENSE_PREVIEW === "1",
    slots: {
      articleA: "[AdSense ad unit ID]",
      articleB: "[AdSense ad unit ID]",
      homeGrid: "[AdSense ad unit ID]",
    },
  },
  defaultAuthor: "Singularity Review",
  // Shown as "Edited by" on every article and added as editor in the article schema.
  editor: { name: "Ararat Ovsepian", slug: "ararat-ovsepian", url: "/authors/ararat-ovsepian/" },
  // Intro text per category slug. Categories without an intro are noindexed and left out of the sitemap.
  categoryIntros: {},
  defaultImage: "/images/brand/og-default-v3.jpg",
  defaultImageAlt: "Singularity Review beside an amber ring around a dark disc above an observatory and mountain skyline at night",
  facebook: "https://www.facebook.com/profile.php?id=61595278645448",
  instagram: "https://www.instagram.com/singularityreview/",
  telegram: "https://t.me/singularityreview",
  year: new Date().getFullYear(),
};
