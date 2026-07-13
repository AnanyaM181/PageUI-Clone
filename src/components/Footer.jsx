const columns = [
  { title: 'Get started', links: ['Home', 'Docs', 'GitHub'] },
  { title: 'Examples', links: ['Templates', 'Usage examples', 'Component docs'] },
  {
    title: 'Support',
    links: ['Submit Issue', 'More docs', 'Deploy with Shipixen', 'Terms of Service', 'Privacy Policy'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-night-soft pt-16">
      <div className="container-lg grid gap-12 pb-12 lg:grid-cols-2">
        {/* Left: brand */}
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/90">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="3" width="12" height="16" rx="2" fill="#fff" opacity="0.9" />
                <rect x="8" y="6" width="12" height="16" rx="2" fill="#C4B5FD" />
              </svg>
            </span>
            <span className="text-2xl font-bold text-white">Page UI</span>
          </div>
          <h3 className="mt-6 text-xl font-bold text-white">
            Landing page components &amp; templates that you can copy &amp; paste
          </h3>
          <p className="mt-4 text-slate-300">
            Page UI is a set of landing page components &amp; templates that
            you can copy &amp; paste into your React/Next.js codebase. Built on
            top of Shadcn UI and TailwindCSS.
          </p>
          <p className="mt-6 font-semibold text-slate-200">Copyright © Page UI</p>
        </div>

        {/* Right: link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-lg font-semibold text-white">{c.title}</h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className={`hover:text-white ${
                        l === 'Deploy with Shipixen' ? 'text-emerald-400' : 'text-slate-300'
                      }`}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Social + badges */}
      <div className="container-lg flex flex-col items-center gap-8 pb-10">
        <div className="flex gap-8 text-slate-200">
          <a href="#" aria-label="X / Twitter" className="hover:text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.9 2H22l-6.8 7.8L23.3 22h-6.3l-4.9-6.4L6.5 22H3.4l7.3-8.3L1 2h6.5l4.4 5.9L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" />
            </svg>
          </a>
          <a href="#" aria-label="GitHub" className="hover:text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.9 10.9c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C19.3 4.7 20.3 5 20.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.6.8.5A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
            </svg>
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-orange-400/60 bg-white px-5 py-3">
            <span className="text-2xl">🥇</span>
            <div className="text-left">
              <p className="text-[10px] font-bold tracking-wider text-orange-500">PRODUCT HUNT</p>
              <p className="font-bold text-orange-600">#1 Product of the Day</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-orange-400/60 bg-white px-5 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-orange-500 font-bold text-white">P</span>
            <div className="text-left">
              <p className="text-[10px] font-bold tracking-wider text-orange-500">#1 PRODUCT OF THE WEEK</p>
              <p className="font-bold text-orange-600">Developer Tools</p>
            </div>
          </div>
        </div>

        <p className="text-slate-300">
          © 2026 &nbsp;•&nbsp; Page UI &nbsp;•&nbsp; Built with Shipixen 📦
        </p>
      </div>
    </footer>
  )
}
