const testimonials = [
  {
    quote: 'Love the themeable and responsive design plus the dark mode.',
    name: 'Isa T.',
    handle: '@isacoding',
    color: 'bg-orange-400',
  },
  {
    quote:
      'What can be best than free and complete out-of-the box templates integrated with your favorite framework? Only templates that are made with so much care as PageUI.',
    name: 'Mycolaos',
    handle: '@mycolaos',
    color: 'bg-sky-400',
  },
  {
    quote: 'This is amazing [...] Gonna use it always 🚀',
    name: 'Adarsh G.',
    handle: '@Adarsh___gupta',
    color: 'bg-emerald-400',
  },
  {
    quote:
      'Love this. This fills a need for specific template components that are missing from the big component libraries. Super excited to add to my project.',
    name: 'Devon R.',
    handle: '@devbuilds',
    color: 'bg-purple-400',
  },
  {
    quote: 'This is such a marketing powerhouse',
    name: 'SnackStack',
    handle: '@stonedFractals',
    color: 'bg-teal-400',
  },
  {
    quote: 'Thank you for the amazing idea, now I can ship pages way faster!',
    name: 'Yeddie',
    handle: '@helloyeddie',
    color: 'bg-amber-400',
  },
]

function Card({ t }) {
  return (
    <figure className="mb-6 break-inside-avoid rounded-2xl bg-night-card p-6 ring-1 ring-white/5">
      <blockquote className="text-slate-200">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className={`h-11 w-11 rounded-full ${t.color}`} />
        <div>
          <p className="flex items-center gap-1 font-semibold text-white">
            {t.name}
            {/* verified badge */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#3B82F6">
              <path d="M12 2l2.4 2 3.1-.4 1 3 2.9 1.3-1 3L22 14l-2.6 1.7.2 3.1-3.1.6L15 22l-3-1.4L9 22l-1.5-2.6-3.1-.6.2-3.1L2 14l1.6-3.1-1-3L5.5 6.6l1-3 3.1.4L12 2z" />
              <path d="m9 12 2 2 4-4" stroke="#fff" strokeWidth="2" fill="none" />
            </svg>
          </p>
          <p className="text-sm text-slate-400">{t.handle}</p>
        </div>
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  return (
    <section className="bg-night-soft py-24">
      <div className="container-lg">
        <h2 className="heading text-center text-4xl sm:text-5xl">
          From Code to Conversion: Real Stories from Real Users
        </h2>
        <p className="mx-auto mt-6 max-w-4xl text-lg text-slate-300">
          These are the voices of the folks who have incorporated Page UI into
          their workflow. But don't take our word for it. Read about their
          experiences straight from their keyboards.
        </p>

        <div className="mx-auto mt-14 max-w-5xl columns-1 gap-6 sm:columns-2 lg:columns-3">
          {testimonials.map((t) => (
            <Card key={t.handle} t={t} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href="#" className="btn-primary">Read more testimonials</a>
        </div>
      </div>
    </section>
  )
}
