# 🍽️ FlavorFusion - Premium Food Delivery App

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.4-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.2.0-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/license-Private-red)

> **FlavorFusion** is a modern, full-featured food delivery web application built with Next.js 16, React 19, TypeScript, Tailwind CSS, and shadcn/ui. It offers a beautiful storefront experience with a menu browser, cart system, checkout flow, order tracking, contact page, and an about page.

---

## 📸 Preview

| Page | Description |
|------|-------------|
| 🏠 Home | Hero banner, popular dishes, category sections, features |
| 🍕 Menu | Browse and filter food items by category |
| 🛒 Cart | Slide-out cart sidebar with item management |
| 💳 Checkout | Complete order form with delivery details |
| 📦 Orders | Track your order status |
| 📖 About | Team profiles and restaurant story |
| 📬 Contact | Contact form and info |

---

## 🧰 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.1.6 | React framework with App Router |
| [React](https://react.dev/) | 19.2.4 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.7.3 | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4.2.0 | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | 4.0.0 | Accessible component library |
| [Radix UI](https://www.radix-ui.com/) | various | Headless UI primitives |
| [Lucide React](https://lucide.dev/) | 0.564.0 | Icon library |
| [React Hook Form](https://react-hook-form.com/) | 7.54.1 | Form handling |
| [Zod](https://zod.dev/) | 3.24.1 | Schema validation |
| [Recharts](https://recharts.org/) | 2.15.0 | Data charts |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.6 | Dark/light theme |
| [Vercel Analytics](https://vercel.com/analytics) | 1.6.1 | Usage analytics |
| [Sonner](https://sonner.emilkowal.ski/) | 1.7.1 | Toast notifications |
| [pnpm](https://pnpm.io/) | latest | Package manager |

---

## 📁 Project Structure

```
flavorfusion/
├── app/                        # Next.js App Router pages
│   ├── page.tsx                # Home page
│   ├── layout.tsx              # Root layout (Navbar, Footer, Cart)
│   ├── globals.css             # Global styles
│   ├── about/page.tsx          # About page
│   ├── checkout/page.tsx       # Checkout page
│   ├── contact/page.tsx        # Contact page
│   ├── menu/page.tsx           # Menu browse page
│   └── orders/page.tsx         # Orders tracking page
│
├── components/                 # Reusable React components
│   ├── navbar.tsx              # Top navigation bar
│   ├── footer.tsx              # Site footer
│   ├── hero-section.tsx        # Home hero banner
│   ├── popular-dishes.tsx      # Popular dishes section
│   ├── category-section.tsx    # Category filter section
│   ├── features-section.tsx    # Features highlight section
│   ├── food-card.tsx           # Individual food item card
│   ├── cart-provider.tsx       # Cart context/state provider
│   ├── cart-sidebar.tsx        # Slide-out cart drawer
│   ├── theme-provider.tsx      # Dark/light theme wrapper
│   └── ui/                     # shadcn/ui component library
│
├── lib/
│   ├── food-data.ts            # Food items & categories data
│   └── utils.ts                # Utility functions (cn helper)
│
├── hooks/
│   ├── use-mobile.ts           # Mobile viewport detection hook
│   └── use-toast.ts            # Toast notification hook
│
├── public/                     # Static assets (icons, images)
├── styles/
│   └── globals.css             # Additional global styles
├── .gitignore
├── next.config.mjs
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
└── tsconfig.json
```

---

## ✨ Features

- 🛍️ **Browse Menu** — Filter food items by category (Pizza, Burgers, Pasta, Sushi, Desserts, Drinks)
- 🛒 **Shopping Cart** — Add/remove items, quantity control via slide-out sidebar
- 💳 **Checkout Flow** — Delivery address form with order summary
- 📦 **Order Tracking** — View and track placed orders
- 🌙 **Dark / Light Mode** — Theme toggle powered by `next-themes`
- 📱 **Fully Responsive** — Mobile-first design with Tailwind CSS
- ✅ **Form Validation** — React Hook Form + Zod schema validation
- 📊 **Vercel Analytics** — Built-in usage tracking

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed on your machine:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [pnpm](https://pnpm.io/installation) — this project uses pnpm as the package manager

To install pnpm globally:
```bash
npm install -g pnpm
```

### Installation

1. **Clone the repository** (after uploading to GitHub):
```bash
git clone https://github.com/YOUR_USERNAME/flavorfusion.git
cd flavorfusion
```

2. **Install dependencies:**
```bash
pnpm install
```

3. **Run the development server:**
```bash
pnpm dev
```

4. **Open your browser** and go to:
```
http://localhost:3000
```

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server at localhost:3000 |
| `pnpm build` | Build the app for production |
| `pnpm start` | Run the production build locally |
| `pnpm lint` | Run ESLint to check code quality |

---

## 🌐 Deployment

This project is optimized for deployment on **Vercel** (the creators of Next.js).

### Deploy on Vercel (Recommended)

1. Push your code to GitHub (see guide below)
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"New Project"** → import your repository
4. Click **Deploy** — Vercel auto-detects Next.js settings

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m "Add your feature"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is private. All rights reserved.

---

## 👨‍💻 Author

Built with ❤️ using Next.js and shadcn/ui.