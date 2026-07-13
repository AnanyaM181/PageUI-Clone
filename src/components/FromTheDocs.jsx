const posts = [
  {
    title: 'Landing Leading Pill components',
    date: 'May 31, 2025',
    text: 'A flexible inline pill component for announcements, badges, and call-to-action elements with SVG borders, gradient variants, glass backgrounds, and comprehensive customization options.',
    tags: ['GUIDE', 'COMPONENTS', 'LANDING-PAGE', 'REACT', 'TAILWIND-CSS', 'PILL', 'BADGE', 'SHADCN-UI'],
  },
  {
    title: 'Landing Page Primary CTA Text Effects Components',
    date: 'May 31, 2025',
    text: 'A collection of text effects for the primary CTA section. Great for adding visual interest to your landing page and making it more engaging.',
    tags: ['GUIDE', 'COMPONENTS', 'REACT', 'TAILWIND-CSS', 'TEXT-EFFECTS', 'CTA', 'SHADCN-UI'],
  },
  {
    title: 'Landing Page Primary CTA Background Effects Components',
    date: 'May 30, 2025',
    text: 'A collection of animated background effects for the primary CTA section. Great for adding visual interest to your landing page and making it more engaging.',
    tags: ['GUIDE', 'COMPONENTS', 'REACT', 'BACKGROUND-EFFECTS', 'PARTICLES', 'ANIMATION', 'CANVAS'],
  },
  {
    title: 'Landing Page Price Comparison',
    date: 'May 29, 2025',
    text: 'A comprehensive price comparison component that allows you to compare features across 2-5 products or services with customizable headers, footers, and feature lists.',
    tags: ['GUIDE', 'COMPONENTS', 'REACT', 'PRICING', 'COMPARISON', 'FEATURES', 'SHADCN-UI'],
  },
  {
    title: 'About Section',
    date: 'May 16, 2025',
    text: 'Showcase your company information with elegant About, Vision, and Mission sections to build trust with your audience',
    tags: ['GUIDE', 'COMPONENTS', 'ABOUT', 'VISION', 'MISSION', 'COMPANY-INFO', 'SHADCN-UI'],
  },
]

export default function FromTheDocs() {
  return (
    <section id="docs" className="bg-night py-24">
      <div className="container-lg">
        <h2 className="heading text-4xl sm:text-5xl">From the docs</h2>
        <div className="mt-12 space-y-8">
          {posts.map((p) => (
            <article key={p.title} className="rounded-2xl bg-black/40 p-8 ring-1 ring-white/5 transition hover:ring-primary/40">
              <h3 className="heading text-2xl sm:text-3xl">{p.title}</h3>
              <p className="mt-1 text-slate-400">{p.date}</p>
              <p className="mt-5 text-lg text-slate-300">{p.text}</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-indigo-400">
                {p.tags.map((t) => (
                  <a key={t} href="#" className="hover:text-indigo-300">{t}</a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <a href="#" className="mt-10 inline-block text-lg text-indigo-400 hover:text-indigo-300">
          See more &rarr;
        </a>
      </div>
    </section>
  )
}
