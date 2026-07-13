import LaurelBadge from './LaurelBadge'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-night to-night-soft">
      <div className="container-lg grid items-center gap-12 py-20 lg:grid-cols-2">
        {/* Left: text */}
        <div>
          <div className="mb-8 flex flex-wrap gap-8">
            <LaurelBadge top="Product of the Day" bottom="1st" />
            <LaurelBadge top="#1 Product of the week" bottom="Developer Tools" />
          </div>

          <h1 className="heading text-5xl leading-tight sm:text-6xl">
            Landing page components that{' '}
            <span className="bg-gradient-to-r from-sky to-primary bg-clip-text text-transparent">
              look great
            </span>{' '}
            <span className="text-primary">&amp; convert</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Page UI is a set of landing page components &amp; templates that
            you can copy &amp; paste into your codebase. Made for React &amp;
            built on top of TailwindCSS.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#" className="btn bg-black text-white ring-1 ring-emerald-400/60 shadow-glow-green hover:bg-slate-900">
              Get Started
            </a>
            <a href="#" className="btn-outline">
              {/* GitHub icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.9 10.9c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C19.3 4.7 20.3 5 20.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.6.8.5A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              Read more
            </a>
            <span className="flex items-center gap-2 font-semibold text-mint">
              🎁 Free &amp; open source
            </span>
          </div>
        </div>

        {/* Right: product mockup */}
        <div className="relative">
          <div className="rounded-2xl bg-gradient-to-br from-slate-200 to-slate-400 p-4 shadow-2xl">
            <div className="overflow-hidden rounded-xl bg-[#1a1033]">
              {/* fake mini landing page (Specta) */}
              <div className="flex items-center justify-between px-5 py-3 text-xs text-slate-300">
                <span className="flex items-center gap-1 font-semibold text-white">
                  <span className="text-purple-400">✳</span> Specta
                </span>
                <span className="hidden sm:flex gap-3 opacity-70">
                  <span>Features</span><span>Docs</span>
                </span>
              </div>
              <div className="px-6 pb-8 pt-4 text-center">
                <p className="font-serif text-xs italic text-pink-400">
                  Video Editing and Shorts made Easy
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Create &amp; edit stunning videos with AI
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-[11px] leading-relaxed text-slate-300">
                  Specta is a revolutionary AI-powered video editing tool that
                  automates the entire video creation process, making it easy
                  to produce professional videos. With no skills required.
                </p>
                <button className="mt-4 rounded-md bg-fuchsia-600 px-4 py-2 text-xs font-semibold text-white">
                  Start free today
                </button>
                <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-slate-300">
                  <div className="flex -space-x-1">
                    {['bg-rose-400','bg-amber-400','bg-sky-400','bg-lime-400'].map((c) => (
                      <span key={c} className={`h-5 w-5 rounded-full border border-white/40 ${c}`} />
                    ))}
                  </div>
                  <span className="text-yellow-400">★★★★★</span>
                  <span>from 25k+ happy editors</span>
                </div>
              </div>
            </div>
          </div>
          {/* glow */}
          <div className="absolute -inset-8 -z-10 rounded-full bg-primary/20 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
