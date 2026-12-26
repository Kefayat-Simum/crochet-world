/* =========================================================
   Crochet World — Editable Store Data
   =========================================================
   HOW TO EDIT:
   1. Replace WHATSAPP_NUMBER below with your real number
      (country code + number, NO "+" sign, NO spaces).
      Example for Bangladesh: "8801712345678"
   2. Add or edit slides inside HERO_SLIDES.
   3. Add or edit products inside PRODUCTS.
      - Put your product photos in an `images/` folder and set:
        image: "images/my-photo.jpg"
   ========================================================= */

const WHATSAPP_NUMBER = "8801XXXXXXXXX";

const HERO_SLIDES = [
  {
    image: "images/hero-1.jpg",
    badge: {
      en: "Handmade with Love",
      bn: "ভালোবাসায় হাতে তৈরি",
    },
    title: {
      en: "Cozy Crochet Made by Mom",
      bn: "মায়ের হাতে তৈরি উষ্ণ ক্রোশেট",
    },
    subtitle: {
      en: "Soft, timeless yarn creations crafted stitch by stitch right at home.",
      bn: "প্রতিটি সেলাইয়ে যত্ন ও ভালোবাসায় তৈরি নরম ও সুন্দর হস্তশিল্প।",
    },
    cta: {
      en: "Explore Collection",
      bn: "কালেকশন দেখুন",
    },
    target: "#products",
  },
  {
    image: "images/hero-2.jpg",
    badge: {
      en: "Warm Home Decor",
      bn: "ঘরের উষ্ণ সাজ",
    },
    title: {
      en: "Bring Warmth to Every Corner",
      bn: "প্রতিটি কোণে আনুন আন্তরিক উষ্ণতা",
    },
    subtitle: {
      en: "From floral coasters to cozy table runners, made to order in your favorite colors.",
      bn: "ফুলের কোস্টার থেকে শুরু করে টেবিল রানার—আপনার পছন্দের রঙে তৈরি।",
    },
    cta: {
      en: "Shop Home Decor",
      bn: "হোম ডেকর দেখুন",
    },
    target: "#products",
  },
  {
    image: "images/hero-3.jpg",
    badge: {
      en: "Easy Ordering",
      bn: "সহজ অর্ডার",
    },
    title: {
      en: "Order Instantly on WhatsApp",
      bn: "হোয়াটসঅ্যাপে সহজেই অর্ডার করুন",
    },
    subtitle: {
      en: "Simply tap Buy Now on your favorite item to send us the product ID.",
      bn: "পছন্দের পণ্যের 'কিনুন' বাটনে চাপলেই পণ্যের আইডি সহ হোয়াটসঅ্যাপে মেসেজ চলে যাবে।",
    },
    cta: {
      en: "Browse Gifts",
      bn: "উপহার দেখুন",
    },
    target: "#products",
  },
];

/* Main products — edit prices, IDs, or descriptions anytime */
const PRODUCTS = [
  {
    id: "CW-001",
    category: "bags",
    price: 850,
    tag: { en: "Handmade", bn: "হাতে তৈরি" },
    name: {
      en: "Maroon Granny Square Tote Bag",
      bn: "মেরুন গ্র্যানি স্কয়ার টোট ব্যাগ",
    },
    description: {
      en: "Deep maroon crochet shoulder bag featuring colorful sunflower granny squares on the front.",
      bn: "সামনে রঙিন সূর্যমুখী গ্র্যানি স্কয়ার নকশাসহ গাঢ় মেরুন রঙের হাতে বোনা শোল্ডার ব্যাগ।",
    },
    image: "images/bag-main.jpg",
    gallery: ["images/bag-angles.jpg", "images/bag-main.jpg"],
  },
  {
    id: "CW-002",
    category: "wearables",
    price: 650,
    tag: { en: "Cozy", bn: "আরামদায়ক" },
    name: {
      en: "Maroon Ribbed Fringe Scarf",
      bn: "মেরুন রিবড ফ্রিঞ্জ স্কার্ফ",
    },
    description: {
      en: "Soft, chunky ribbed crochet scarf in rich maroon with classic hand-tied fringe edges.",
      bn: "নরম ও উষ্ণ গাঢ় মেরুন রঙের রিবড ক্রোশেট স্কার্ফ, দুই প্রান্তে সুন্দর ঝালরসহ।",
    },
    image: "images/scarf-main.jpg",
    gallery: ["images/scarf-angles.jpg", "images/scarf-main.jpg"],
  },
  {
    id: "CW-003",
    category: "decor",
    price: 450,
    tag: { en: "Colorful", bn: "রঙিন" },
    name: {
      en: "Floral Crochet Table Mat",
      bn: "ফ্লোরাল ক্রোশেট টেবিল ম্যাট",
    },
    description: {
      en: "Vibrant round white crochet table mat bordered with bright red, pink, orange, and yellow flowers.",
      bn: "সাদা বৃত্তাকার টেবিল ম্যাটের চারপাশে লাল, গোলাপি, কমলা ও হলুদ রঙের হাতে বোনা ফুলের সাজ।",
    },
    image: "images/mat-main.png",
    gallery: ["images/mat-angles.png", "images/mat-main.png"],
  },
  {
    id: "CW-004",
    category: "decor",
    price: 950,
    tag: { en: "Custom Size", bn: "কাস্টম সাইজ" },
    name: {
      en: "Deep Fridge Top Mat",
      bn: "ডিপ ফ্রিজ টপ ম্যাট",
    },
    description: {
      en: "Thick handmade crochet mat for deep fridges in red, navy blue, brown, and white. Custom colors and sizes available.",
      bn: "ডিপ ফ্রিজের জন্য লাল, নেভি ব্লু, বাদামি ও সাদা রঙের মোটা হাতে বোনা ক্রোশেট ম্যাট। আপনার পছন্দমতো রঙ ও সাইজে তৈরি করা যায়।",
    },
    image: "images/fridge-mat.jpg",
    gallery: ["images/fridge-mat.jpg"],
  },
  {
    id: "CW-005",
    category: "decor",
    price: 1850,
    tag: { en: "Set", bn: "সেট" },
    name: {
      en: "Yellow & Green Dining Mat Set",
      bn: "হলুদ ও সবুজ ডাইনিং ম্যাট সেট",
    },
    description: {
      en: "Bright sunflower-inspired crochet dining table runner with matching round placemats. Custom colors and piece counts available.",
      bn: "উজ্জ্বল হলুদ ও সবুজ রঙের হাতে বোনা ডাইনিং টেবিল রানার ও ম্যাচিং গোল ম্যাট সেট। পছন্দমতো রঙ ও পিস সংখ্যায় কাস্টমাইজ করা যায়।",
    },
    image: "images/dining-yellow-main.jpg",
    gallery: ["images/dining-yellow-detail.jpg", "images/dining-yellow-main.jpg"],
  },
  {
    id: "CW-006",
    category: "decor",
    price: 1950,
    tag: { en: "Classic", bn: "ক্লাসিক" },
    name: {
      en: "Navy & Cream Dining Mat Set",
      bn: "নেভি ব্লু ও ক্রিম ডাইনিং ম্যাট সেট",
    },
    description: {
      en: "Elegant rectangular navy blue crochet table runner and placemats finished with scalloped cream lace borders.",
      bn: "নেভি ব্লু রঙের আয়তাকার ক্রোশেট টেবিল রানার ও প্লেসম্যাট সেট, চারপাশে ক্রিম রঙের সুন্দর লেস বর্ডারসহ।",
    },
    image: "images/dining-navy.jpg",
    gallery: ["images/dining-navy.jpg"],
  },
  {
    id: "CW-007",
    category: "wearables",
    price: 550,
    tag: { en: "Baby Set", bn: "বেবি সেট" },
    name: {
      en: "Red Baby Hat & Booties Set",
      bn: "লাল বেবি টুপি ও জুতা সেট",
    },
    description: {
      en: "Soft, warm red crochet baby beanie with a fluffy pom-pom and matching booties with cute flower accents. Custom colors and sizes available.",
      bn: "নরম ও উষ্ণ লাল রঙের পম-পম টুপি ও ফুল দেওয়া ম্যাচিং বেবি জুতা সেট। পছন্দমতো রঙ ও সাইজে তৈরি করা যায়।",
    },
    image: "images/baby-set-red.jpg",
    gallery: ["images/baby-set-red.jpg"],
  },
];
