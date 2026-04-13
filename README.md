# Vicky Mahajan — Portfolio v2

A modern, fully responsive personal portfolio website built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Live Demo

[vicky-mahajan.vercel.app](https://vicky-mahajan.vercel.app)

## ✨ Features

- Smooth scroll powered by Lenis
- Custom animated cursor (desktop only)
- Typing animation in Hero section
- Scroll-triggered reveal animations
- Animated scroll progress bar
- GitHub stats with live contribution grid
- Working contact form via EmailJS
- Fully responsive (mobile, tablet, desktop)
- SEO optimized with Open Graph, robots.txt & sitemap
- Back to top button

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Smooth Scroll | Lenis |
| Contact Form | EmailJS |
| Icons | React Icons |
| Deployment | Vercel |

## 📁 Project Structure

```
src/
├── app/          # Next.js app router (layout, page, og, sitemap, robots)
├── components/   # Navbar, Footer, CustomCursor, SmoothScroll, GitHubStats, etc.
├── sections/     # Hero, About, Skills, Experience, Projects, Education, Contact
├── data/         # All portfolio content (index.ts)
└── hooks/        # useScrollReveal, useMediaQuery
```

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these values from [emailjs.com](https://www.emailjs.com) after setting up your service and template.

## 📄 License

MIT
