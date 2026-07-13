// "Inspired by the best" — templates showcase
const templates = [
  {
    name: 'Gnomie AI',
    isNew: true,
    description:
      'A landing page template for a B2C AI SaaS app, featuring carousel examples and product tours.',
    frame: 'from-lime-300 to-lime-400',
    tags: ['AI', 'SaaS', 'carousel', 'product tour', 'B2C'],
    preview: {
      brand: '🏠 Gnomie AI',
      title: 'Beautiful Garden Designs in Minutes',
      text: 'AI-powered garden design and landscaping. Tailored for your region.',
      button: 'Try Gnomie for free',
      buttonColor: 'bg-lime-500',
    },
  },
  {
    name: 'Specta',
    isNew: false,
    description:
      'A landing page template for a creator platform, featuring a marquee section and a showcase section.',
    frame: 'from-pink-300 to-fuchsia-300',
    tags: ['creator', 'marquee', 'showcase'],
    preview: {
      brand: '✳ Specta',
      title: 'Create & edit stunning videos with AI',
      text: 'Automates the entire video creation process. No skills required.',
      button: 'Start free today',
      buttonColor: 'bg-fuchsia-600',
    },
  },
  {
    name: 'Minimum Via',
    isNew: false,
    description:
      'A landing page template for a minimalistic product, or productized agency. Uses text and minimal colors to create a clean look.',
    frame: 'from-slate-500 to-slate-600',
    tags: ['text', 'agency', 'SaaS', 'minimal', 'clean', 'simple'],
    preview: {
      brand: '◫ minimum via',
      title: 'Plain language. Great results.',
      text: 'We use plain language, creative concepts, and an obsession with positive brand experiences.',
      button: 'Get in touch',
      buttonColor: 'bg-slate-800',
      light: true,
    },
  },
]

function TemplateCard({ t }) {
  const p = t.preview
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${t.frame} p-3 shadow-xl transition hover:-translate-y-1`}>
      <div className={`h-full rounded-xl p-5 ${p.light ? 'bg-slate-100 text-slate-800' : 'bg-[#140f2b] text-white'}`}>
        <p className="text-xs font-semibold opacity-80">{p.brand}</p>
        <h4 className={`mt-4 font-display text-lg font-bold ${p.light ? 'font-serif' : ''}`}>
          {p.title}
        </h4>
        <p className="mt-2 text-xs leading-relaxed opacity-70">{p.text}</p>
        <button className={`mt-4 rounded-md px-3 py-1.5 text-xs font-semibold text-white ${p.buttonColor}`}>
          {p.button}
        </button>
      </div>
    </div>
  )
}

export default function TemplatesSection() {
  return (
    <section id="templates" className="bg-night py-24">
      <div className="container-lg">
        <h2 className="heading text-4xl sm:text-5xl">Inspired by the best</h2>
        <p className="mt-6 max-w-3xl text-lg text-slate-300">
          Designing a website is hard. Making a sale is hard. We've spent
          months painstakingly analyzing the most successful SaaS landing pages
          to create <span className="text-accent">templates that convert</span>{' '}
          &mdash; copy &amp; paste any section in your app.
        </p>
        <a href="#" className="mt-5 inline-flex items-center gap-2 text-accent hover:underline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 4h6v6M20 4 9 15M20 14v6H4V4h6" />
          </svg>
          See all templates
        </a>

        {/* One row per template */}
        <div className="mt-16 space-y-20">
          {templates.map((t) => (
            <div key={t.name} className="grid items-center gap-10 lg:grid-cols-4">
              <div>
                <h3 className="heading flex items-center gap-3 text-2xl">
                  {t.name}
                  {t.isNew && (
                    <span className="rounded-md bg-fuchsia-600 px-2 py-0.5 text-xs font-semibold text-white">
                      New
                    </span>
                  )}
                </h3>
                <p className="mt-4 text-slate-300">{t.description}</p>
                <div className="my-5 h-px w-16 bg-white/20" />
                <a href="#" className="inline-flex items-center gap-2 text-slate-200 hover:text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 4h6v6M20 4 9 15M20 14v6H4V4h6" />
                  </svg>
                  View template
                </a>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-primary/30 px-2 py-1 text-xs text-purple-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {/* three preview cards */}
              <div className="grid gap-6 sm:grid-cols-3 lg:col-span-3">
                <TemplateCard t={t} />
                <TemplateCard t={t} />
                <TemplateCard t={t} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
