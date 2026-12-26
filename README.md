# 🧶 Crochet World

A warm, cozy, bilingual (**English** & **বাংলা**) storefront website for selling handmade crochet products made by Mom. No backend or automation required—products are managed directly in code, and customers order via **WhatsApp** using the product ID.

## Features

- **Bilingual (EN / বাংলা):** Switch between English and Bangla anytime (preference is saved in `localStorage`).
- **Hero Slideshow:** Auto-advancing slideshow with manual arrows and dot indicators using local images.
- **Easy Code-Based Products:** Add, edit, or remove products right inside [`products.js`](products.js).
- **Multi-Angle Product Quick-View:** Homepage shows a single clean photo per product; clicking a card opens a modal with additional angle/detail photos and thumbnail switching.
- **Category Filtering:** Filter products by **All**, **Bags**, **Home Decor**, **Gifts**, and **Wearables**.
- **Custom Orders Highlighted:** Lets customers know they can customize **color, size, and some designs**.
- **Direct WhatsApp Ordering:** Clicking **Buy Now** (`কিনুন`) opens WhatsApp with a pre-filled message containing the product ID:
  - English: `I would like to buy - "CW-001"`
  - বাংলা: `আমি এটি কিনতে চাই - "CW-001"`
- **No Contact Details Footer:** Minimal footer with just the brand name and copyright.
- **Yarn Favicon:** Uses the `🧶` icon as the browser tab favicon.

## Project Structure

```text
Homemade/
├── index.html          # Main page layout and yarn favicon
├── styles.css          # Warm & cozy theme styling (responsive)
├── products.js         # Editable WhatsApp number, hero slides, and products
├── script.js           # Slideshow, filters, modal gallery, EN/বাংলা switcher
├── images/             # Hero and product images
│   ├── hero-1.jpg
│   ├── hero-2.jpg
│   ├── hero-3.jpg
│   ├── bag-main.jpg
│   ├── bag-angles.jpg
│   ├── scarf-main.jpg
│   ├── scarf-angles.jpg
│   ├── mat-main.png
│   ├── mat-angles.png
│   ├── fridge-mat.jpg
│   ├── dining-yellow-main.jpg
│   ├── dining-yellow-detail.jpg
│   ├── dining-navy.jpg
│   └── baby-set-red.jpg
└── README.md
```

## Current Products

| ID | Product | Category | Price (Placeholder) |
| :--- | :--- | :--- | :--- |
| `CW-001` | Maroon Granny Square Tote Bag | Bags | ৳850 |
| `CW-002` | Maroon Ribbed Fringe Scarf | Wearables | ৳650 |
| `CW-003` | Floral Crochet Table Mat | Home Decor | ৳450 |
| `CW-004` | Deep Fridge Top Mat | Home Decor | ৳950 |
| `CW-005` | Yellow & Green Dining Mat Set | Home Decor | ৳1,850 |
| `CW-006` | Navy & Cream Dining Mat Set | Home Decor | ৳1,950 |
| `CW-007` | Red Baby Hat & Booties Set | Wearables | ৳550 |

## How to Use & Customize

### 1. Run Locally
Simply double-click `index.html` to open it in any web browser. No server or build step is needed.

### 2. Set Your WhatsApp Number
Open `products.js` and replace the placeholder with your real WhatsApp number (include country code, **no `+` or spaces**):

```js
const WHATSAPP_NUMBER = "8801712345678";
```

### 3. Add a New Product
1. Save the product image(s) inside the `images/` folder.
2. Add a new object to the `PRODUCTS` array in `products.js`:

```js
{
  id: "CW-008",
  category: "decor", // "bags", "decor", "gifts", or "wearables"
  price: 500,
  tag: { en: "New", bn: "নতুন" }, // or null
  name: {
    en: "English Product Name",
    bn: "বাংলা পণ্যের নাম",
  },
  description: {
    en: "Short English description.",
    bn: "ছোট বাংলা বিবরণ।",
  },
  image: "images/your-main-photo.jpg",
  gallery: ["images/your-angle-photo.jpg", "images/your-main-photo.jpg"],
}
```

### 4. Hosting (Optional)
Since this is a static HTML/CSS/JS site, you can host it for free on **GitHub Pages**, **Netlify**, or **Vercel** by uploading the folder contents.
