// ---------------------------------------------------------------------------
// This file is the site's product database for now (static, in-code).
// Later, replace this with a real database (Supabase/Postgres) and have your
// automation system POST new entries here via an API route instead of
// editing this file directly. Each object below is the exact shape a new
// entry needs.
// ---------------------------------------------------------------------------

const products = [
  {
    slug: "soundcore-aero-x2",
    name: "SoundCore Aero X2",
    category: "Audio",
    summary: "Battery, comfort & ANC put to the test.",
    price: "$59.99",
    score: 8.5,
    channel: "Tech Buddie",
    youtubeId: "", // paste the YouTube video ID here once uploaded
    affiliateUrl: "https://www.amazon.com/dp/EXAMPLE1?tag=yourtag-20",
    verdict:
      "A genuinely strong pick under $60 — ANC punches above its price, though the case feels a little plasticky.",
    pros: [
      "Excellent ANC for the price tier",
      "22-hour tested battery life with ANC on",
      "Comfortable for 3+ hour sessions"
    ],
    cons: ["Case build feels cheap", "No wireless charging"],
    specs: [
      ["Battery life (tested)", "22 hrs w/ ANC"],
      ["Driver size", "11mm"],
      ["Bluetooth version", "5.3"],
      ["Water resistance", "IPX5"],
      ["Weight (per bud)", "5.4g"]
    ]
  },
  {
    slug: "aqara-hub-m3",
    name: "Aqara Hub M3",
    category: "Smart Home",
    summary: "Matter support tested against 12 real devices in our smart-home rig.",
    price: "$59.99",
    score: 9.2,
    channel: "Gadget Verse",
    youtubeId: "",
    affiliateUrl: "https://www.amazon.com/dp/EXAMPLE2?tag=yourtag-20",
    verdict:
      "The most reliable Matter hub we've tested this year — zero dropped connections across a two-week trial.",
    pros: ["Rock-solid Matter/Thread reliability", "Clean app experience", "Wide device compatibility"],
    cons: ["Requires ethernet for full reliability"],
    specs: [
      ["Protocol support", "Matter, Zigbee, Thread"],
      ["Connectivity", "Wi-Fi + Ethernet"],
      ["Devices tested against", "12"],
      ["Setup time (tested)", "6 minutes"]
    ]
  },
  {
    slug: "lenovo-slim-7i",
    name: "Lenovo Slim 7i",
    category: "Laptops",
    summary: "48-hour real-world battery test under daily creator workload.",
    price: "$979.00",
    score: 7.6,
    channel: "Tech Space",
    youtubeId: "",
    affiliateUrl: "https://www.amazon.com/dp/EXAMPLE3?tag=yourtag-20",
    verdict:
      "Solid mid-range creator laptop. Battery life is good but not class-leading, and the fans get audible under sustained load.",
    pros: ["Sharp 2.8K display", "Comfortable keyboard", "Good port selection"],
    cons: ["Fan noise under sustained load", "Middling battery vs. category leaders"],
    specs: [
      ["Display", "14\" 2.8K OLED"],
      ["Battery (tested, mixed use)", "9.5 hrs"],
      ["Weight", "1.4 kg"],
      ["Ports", "2x USB-C, 1x USB-A, HDMI"]
    ]
  },
  {
    slug: "dji-osmo-pocket-3",
    name: "DJI Osmo Pocket 3",
    category: "Cameras",
    summary: "Low-light and gimbal-stability tested across five shoot conditions.",
    price: "$519.00",
    score: 9.5,
    channel: "Gadget Bits",
    youtubeId: "",
    affiliateUrl: "https://www.amazon.com/dp/EXAMPLE4?tag=yourtag-20",
    verdict:
      "The best pocket gimbal camera we've tested — the 1-inch sensor genuinely changes the low-light game at this size.",
    pros: ["Excellent low-light performance", "Buttery gimbal stabilization", "Flip screen is genuinely useful"],
    cons: ["Battery drains fast in 4K60", "Accessories add up quickly"],
    specs: [
      ["Sensor", "1-inch CMOS"],
      ["Max resolution", "4K/120fps"],
      ["Battery life (tested, 4K)", "70 minutes"],
      ["Weight", "179g"]
    ]
  }
];

export default products;

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}
