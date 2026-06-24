# ❄️ ProSnow — app.js Overview

A Node.js + Express web app for a snow removal business using EJS templating.

---

## 🔧 Tech Stack

| Tool | Purpose |
|---|---|
| `Express.js` | Web server & routing |
| `EJS` | Server-side HTML templating |
| `express.urlencoded` | Form data parsing |
| `express.static` | Serving public assets |

**Port:** `3000` → `http://localhost:3000`

---

## 📦 Shared Data

### `site` — Global Brand Info
```js
{ name, phone, email }
```

### `services` — 4 Service Cards (used on Home & Services pages)
| Service | Route |
|---|---|
| Residential Snow Plowing | `/services/residential` |
| Commercial Snow Removal | `/services/commercial` |
| Ice Control & Deicing | `/services/deicing` |
| Preventative Salting | `/services/salting` |

### `serviceDetails` — Detailed info per service
Each entry contains: `title`, `headline`, `description`, `detailedText`, `image`, `features[]`

### `testimonials` — 3 client reviews
Anna Smith · Robert Davis · Mina Patel

---

## 🛣️ Routes

### GET Routes
| Route | View | Description |
|---|---|---|
| `/` | `index` | Home — hero, stats, services, testimonials |
| `/about` | `about` | Brand story |
| `/services` | `services` | All services listing |
| `/services/residential` | `residential` | Residential detail |
| `/services/commercial` | `commercial` | Commercial detail |
| `/services/deicing` | `deicing` | Deicing detail |
| `/services/salting` | `salting` | Salting detail |
| `/testimonials` | `testimonials` | All reviews |
| `/contact` | `contact` | Contact form |
| `/quote` | `quote` | Quote request form |

### POST Routes
| Route | Action |
|---|---|
| `/contact` | Receives form · re-renders with `sent: true` |
| `/quote` | Receives form · re-renders with `submitted: true` |

> ⚠️ Both forms are **demo only** — no DB or email integration yet.

---

## 🏠 Home Page Data (`/`)

```js
hero    → heading + description
stats   → 500+ Clients · 24/7 Support · 99% Satisfaction · 15+ Years
services → 4 service cards
testimonials → 3 reviews
```

---

## 📁 Expected Folder Structure

```
ProSnow/
├── app.js
├── views/
│   ├── index.ejs
│   ├── about.ejs
│   ├── services.ejs
│   ├── residential.ejs
│   ├── commercial.ejs
│   ├── deicing.ejs
│   ├── salting.ejs
│   ├── testimonials.ejs
│   ├── contact.ejs
│   └── quote.ejs
├── public/
│   └── images/
│       ├── residential_plow.png
│       └── commercial_removal.png
└── package.json
```

---

## 🚀 Run Locally

```bash
npm install express ejs
node app.js
# Visit http://localhost:3000
```

---

*Frontend-only demo — no database or email backend connected.*
