# Page UI Clone — React + Tailwind CSS

A clone of https://pageui.shipixen.com built with **React (JavaScript) + Vite + Tailwind CSS v3**.
This is a learning project (my 2nd React + Tailwind project).

## How to run

1. Make sure Node.js (v18+) is installed → check with `node -v`
2. Open a terminal inside this folder, then:

```bash
npm install
npm run dev
```

3. Open the link it prints (usually http://localhost:5173)

To create a production build: `npm run build`

## Folder structure

```
pageui-clone/
├── index.html              # Entry HTML (loads Google Fonts: Quicksand + Inter)
├── package.json
├── vite.config.js
├── tailwind.config.js      # Custom colors (night, primary, mint...) + fonts
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   └── videos/             # ⬅ PUT YOUR 4-5 VIDEO FILES HERE (mp4)
└── src/
    ├── main.jsx            # React entry point
    ├── index.css           # Tailwind + reusable classes (.btn, .heading...)
    ├── App.jsx             # Assembles all sections top to bottom
    └── components/
        ├── AnnouncementBar.jsx   # Purple "Try Page AI" top bar
        ├── Navbar.jsx            # Sticky nav + mobile hamburger menu
        ├── Hero.jsx              # Headline + Specta mockup card
        ├── LaurelBadge.jsx       # "Product of the Day" award badges
        ├── ProblemSection.jsx    # "Building landing pages is hard" + video
        ├── VideoPlayer.jsx       # Reusable video with big play button
        ├── TemplatesSection.jsx  # Gnomie AI / Specta / Minimum Via cards
        ├── LearnByExample.jsx    # Docs checklist + video
        ├── CtaSection.jsx        # "Ship that landing page today"
        ├── Testimonials.jsx      # Tweet-style testimonial cards
        ├── FeaturesGrid.jsx      # 9 features (Easy Copy & Paste, etc.)
        ├── Faq.jsx               # Accordion (useState)
        ├── FromTheDocs.jsx       # Blog/docs article cards
        └── Footer.jsx            # Links, socials, Product Hunt badges
```

## Adding the videos

The real site has 4–5 demo videos. Drop any `.mp4` files into `public/videos/`
and name them:

- `thief-mode.mp4` (used in ProblemSection)
- `docs-demo.mp4` (used in LearnByExample)

Want more video sections? Reuse the component anywhere:

```jsx
import VideoPlayer from './components/VideoPlayer'
<VideoPlayer src="/videos/my-video.mp4" accent="#8B9CF6" />
```

Until you add files, the block just shows a dark gradient with a play button —
which still looks like the screenshots.

## What each tech does (quick notes for your viva/report)

- **Vite** – dev server & bundler (fast alternative to create-react-app)
- **React** – component-based UI; each page section is one component
- **Tailwind CSS** – utility classes (`bg-night`, `py-24`, `grid`) instead of writing CSS files
- **useState** – used in Navbar (mobile menu) and Faq (accordion open/close)
- **Responsive design** – `sm:` `md:` `lg:` prefixes change layout per screen size
