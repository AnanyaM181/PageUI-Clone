import VideoPlayer from './VideoPlayer'

const points = [
  {
    title: 'World-class docs.',
    text: 'Explore in-depth docs, props and code samples for each component.',
  },
  {
    title: 'Themes at your fingertips.',
    text: 'Switch between themes straight 👀 in the docs. You got that right.',
  },
  {
    title: 'Templates for days.',
    text: 'We are constantly adding new templates and components to the library.',
  },
]

export default function LearnByExample() {
  return (
    <section id="examples" className="relative overflow-hidden bg-night py-24">
      {/* soft green glow like the real site */}
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="container-lg relative">
        <h2 className="heading text-4xl sm:text-5xl">Learn by example</h2>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Page UI documentation has hundreds of examples that you can copy and
          modify. Start from a blank slate to create, start by example to
          innovate.
        </p>

        <div className="mt-12 space-y-10">
          {points.map((p) => (
            <div key={p.title} className="max-w-xl">
              <h3 className="flex items-center gap-3 text-xl font-bold text-white">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6D5DF6" strokeWidth="3">
                  <path d="m4 13 5 5L20 7" />
                </svg>
                {p.title}
              </h3>
              <p className="mt-2 pl-9 text-slate-400">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-4">
          <a href="#" className="btn-primary">Examples</a>
          <a href="#templates" className="btn-outline">Templates</a>
        </div>

        <p className="mt-10 text-lg text-white">
          All templates and components are free to use and open source.
        </p>

        <div className="mt-8">
          <VideoPlayer src="/videos/docs-demo.mp4" accent="#6EE7A0" />
        </div>
      </div>
    </section>
  )
}
