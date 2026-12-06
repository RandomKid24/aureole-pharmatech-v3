import fs from "fs";
import path from "path";

const DOMAIN = "https://www.aureolepharmatech.com";

const MAIN_PAGES = [
  { path: "/", priority: "1.0" },
  { path: "/service", priority: "0.6" },
  { path: "/software", priority: "0.6" },
  { path: "/events", priority: "0.6" },
  { path: "/products", priority: "0.6" },
  { path: "/products/stability-chambers", priority: "0.8" },
  { path: "/products/cleanroom-equipment", priority: "0.8" },
  { path: "/products/table-top-instruments", priority: "0.8" },
  { path: "/products/laboratory-furniture", priority: "0.8" },
  { path: "/about", priority: "0.6" },
  { path: "/about/certification-compliance", priority: "0.6" },
  { path: "/about/plants", priority: "0.6" },
  { path: "/careers", priority: "0.6" },
  { path: "/guides/stability-chamber-vs-humidity-chamber-vs-bod-incubator", priority: "0.7" },
  { path: "/privacy-policy", priority: "0.3" },
];

const ALL_PRODUCT_SLUGS = [
  "humidity-chamber",
  "stability-chamber",
  "bod-incubator",
  "cooling-incubator",
  "cold-chamber",
  "deep-freezer-upto-20c-upto-40c",
  "ultra-low-deep-freezer-80c",
  "photostability-chamber",
  "pharma-refrigerator-dual-zone-chamber",
  "hot-air-oven",
  "vacuum-oven",
  "muffle-furnance",
  "walk-in-humidity-chamber",
  "walk-in-cold-chamber",
  "walk-in-bod-incubator",
  "walk-in-deep-freezer",
  "ultrasonic-bath",
  "water-bath",
  "steam-bath",
  "oil-bath",
  "dry-bath",
  "air-sampler",
  "lab-furniture",
  "stainless-steel-items-and-accessories",
  "wall-side-bench",
  "island-bench",
  "corner-bench",
  "anti-vibration-table",
  "fume-hood",
  "spot-extractor",
  "overhead-cabinet",
  "tall-storage-cabinet",
  "storage-cabinets",
  "laboratory-sinks",
  "laboratory-fittings",
  "lab-accessories",
  "pass-box",
  "laminar-air-flow",
  "sampling-dispensing-booth",
  "biosafety-cabinet",
];

// Only products listed in data/products/catalog.ts get a sitemap entry; removed products drop out automatically.
// Same rules as slugify() in utils/urlUtils.ts.
const slugify = (t) =>
  (t === "Modular Laboratory Furniture" ? "lab-furniture" : t)
    .toLowerCase().replace(/&/g, "and").replace(/\//g, "-").replace(/[()]/g, "").replace(/\./g, "-")
    .replace(/°/g, "").replace(/\s+/g, "-").replace(/--+/g, "-").replace(/^-+|-+$/g, "");
const catalogSrc = fs.readFileSync(path.join(process.cwd(), "data/products/catalog.ts"), "utf8");
const LISTED_SLUGS = new Set(
  [...catalogSrc.matchAll(/products:\s*\[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => slugify(x[1])))
);
const missing = [...LISTED_SLUGS].filter((x) => !ALL_PRODUCT_SLUGS.includes(x));
if (missing.length) console.warn("WARNING: catalog products without a slug in ALL_PRODUCT_SLUGS:", missing);
const PRODUCTS = ALL_PRODUCT_SLUGS.filter((x) => LISTED_SLUGS.has(x));

const CITY_BASE_PRODUCTS = [
  { name: "Walk In BOD Incubator", slugPart: "walk-in-bod-incubator" },
  { name: "Walk In Cold Chamber", slugPart: "walk-in-cold-chamber" },
  { name: "Walk In Deep Freezer", slugPart: "walk-in-deep-freezer" },
  { name: "Walk In Humidity Chamber", slugPart: "walk-in-humidity-chamber" },
];

const PRODUCT_CITY_MAPPING = {
  "walk-in-bod-incubator": [
    "Ahmedabad",
    "Aurangabad",
    "Baddi",
    "Bangalore",
    "Bangladesh",
    "Chennai",
    "Dehradun",
    "Delhi",
    "Ghana",
    "Goa",
    "Guwahati",
    "Haridwar",
    "Hyderabad",
    "Mumbai",
    "Nashik",
    "Nepal",
    "Nigeria",
    "Pithampur",
    "Pune",
    "Vadodara",
    "Vapi",
    "Vietnam",
    "Visakhapatnam",
  ],
  "walk-in-cold-chamber": [
    "Ahmedabad",
    "Aurangabad",
    "Baddi",
    "Bangalore",
    "Bangladesh",
    "Chennai",
    "Dehradun",
    "Delhi",
    "Ghana",
    "Goa",
    "Guwahati",
    "Haridwar",
    "Hyderabad",
    "Mumbai",
    "Nashik",
    "Nepal",
    "Nigeria",
    "Pithampur",
    "Pune",
    "Vadodara",
    "Vapi",
    "Vietnam",
    "Visakhapatnam",
  ],
  "walk-in-deep-freezer": [
    "Ahmedabad",
    "Aurangabad",
    "Baddi",
    "Bangalore",
    "Chennai",
    "Dehradun",
    "Delhi",
    "Goa",
    "Guwahati",
    "Haridwar",
    "Hyderabad",
    "Mumbai",
    "Nashik",
    "Pithampur",
    "Pune",
    "Vadodara",
    "Vapi",
    "Visakhapatnam",
  ],
  "walk-in-humidity-chamber": [
    "Ahmedabad",
    "Aurangabad",
    "Baddi",
    "Bangalore",
    "Bangladesh",
    "Chennai",
    "Dehradun",
    "Delhi",
    "Ghana",
    "Goa",
    "Guwahati",
    "Haridwar",
    "Hyderabad",
    "Mumbai",
    "Mumbai-2",
    "Nashik",
    "Nepal",
    "Nigeria",
    "Pithampur",
    "Pune",
    "Vadodara",
    "Vapi",
    "Vietnam",
    "Visakhapatnam",
  ],
};

const VCARDS = [
  "vrushali-ugalmugale",
  "vasudha-kshirsagar",
  "vaishnavi-vavdhane",
  "shubhangi-chatur",
  "shashikant-khalkar",
  "sejal-badgujar",
  "sagar-tanvar",
  "ritika-sanap",
  "renuka-khairnar",
  "priyanka-karmarkar",
  "prerana-shinde",
  "pratiksha-nikam",
  "prasad-pandit",
  "nisha-nilkanth",
  "namrata-sirsat",
  "mansi-thakkar",
  "asutosh-mohanty",
  "aarti-avhad",
  "akshada-shinde",
  "altaf-shaikh",
  "anita-kanse",
  "asmita-pawar",
  "bhagwat-badgujar",
  "bipin-badgujar",
  "devika-pange",
  "dnyaneshwar-gaikwad",
  "dr-kiran-badgujar",
  "jayashri-bagul",
  "jitendra-tajanpure",
  "komal-kate",
  "mithesh-rai",
  "mrunali-sali",
  "pooja-kolse",
  "ramesh-mali",
  "ramprasad-bairagi",
  "rohan-gujarathi",
  "roshan-patil",
  "sagar-ranmale",
  "sakshi-gujrathi",
  "samir-ekhande",
  "sandip-kale",
  "sanket-jagtap",
  "shalaka-nargolkar",
  "shital-ghorpade",
  "shubham-badgujar",
  "shubhangi-gaikhe",
  "sonali-shirsath",
  "suvarna-palde",
  "vikas-patole",
  "vikrant-shewale",
  "vijay-mahajan",
  "ashwini-sangale",
  "priyanka-mithe",
  "tejal-shinde",
  "yogeeta-pawar",
  "sahil-rajguru",
  "vishwanath-ghuge",
  "pritam-gujarathi",
  "chinna-janumala",
  "deepak-s-andhale",
];

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

// Home & Core Pages
xml +=
  "\n  <!-- ============================================================ -->\n";
xml +=
  "  <!-- HOME & CORE PAGES                                            -->\n";
xml +=
  "  <!-- ============================================================ -->\n\n";
MAIN_PAGES.forEach((page) => {
  xml += `  <url>\n`;
  xml += `    <loc>${DOMAIN}${page.path}${page.path.endsWith("/") || page.path === "" ? "" : "/"}</loc>\n`;
  xml += `  </url>\n`;
});

// Product Pages
xml +=
  "\n  <!-- ============================================================ -->\n";
xml +=
  "  <!-- PRODUCT PAGES                                                -->\n";
xml +=
  "  <!-- ============================================================ -->\n\n";
PRODUCTS.forEach((prod) => {
  xml += `  <url>\n`;
  xml += `    <loc>${DOMAIN}/products/${prod}/</loc>\n`;
  xml += `  </url>\n`;
});

// City-Wise Landing Pages
xml +=
  "\n  <!-- ============================================================ -->\n";
xml +=
  "  <!-- CITY-WISE LANDING PAGES                                      -->\n";
xml +=
  "  <!-- ============================================================ -->\n\n";
CITY_BASE_PRODUCTS.forEach((prod) => {
  const cities = PRODUCT_CITY_MAPPING[prod.slugPart] || [];
  cities.forEach((city) => {
    if (/-\d+$/.test(city)) return; // e.g. Mumbai-2 repeats the Mumbai page and canonicalises to it
    const citySlug = city.toLowerCase();
    xml += `  <url>\n`;
    xml += `    <loc>${DOMAIN}/${prod.slugPart}-manufacturers-and-suppliers-in-${citySlug}/</loc>\n`;
    xml += `  </url>\n`;
  });
});

// vCards are intentionally NOT listed in the sitemap (personal contact pages, not search landing pages).
// vcard_urls.txt is kept as the registry of published vCards only.

xml += "\n</urlset>";

fs.writeFileSync(path.join(process.cwd(), "public", "sitemap.xml"), xml);
console.log("Sitemap generated successfully in public/sitemap.xml");
console.log(`  - ${MAIN_PAGES.length} core pages`);
console.log(`  - ${PRODUCTS.length} product pages`);
console.log(
  `  - City-wise pages: ${CITY_BASE_PRODUCTS.reduce((acc, p) => acc + (PRODUCT_CITY_MAPPING[p.slugPart]?.length || 0), 0)}`,
);
console.log(`  - ${VCARDS.length} v-cards (not in sitemap)`);
