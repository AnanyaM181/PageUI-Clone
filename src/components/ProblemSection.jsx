import VideoPlayer from './VideoPlayer'

export default function ProblemSection() {
  return (
    <section className="bg-night-soft py-24">
      <div className="container-lg text-center">
        <h2 className="heading mx-auto max-w-3xl text-4xl sm:text-5xl leading-tight">
          Building &amp; designing landing pages is hard
        </h2>

        <p className="mt-8 text-xl text-slate-200">
          Page UI is <em className="font-semibold">landing pages on easy mode</em>.
          <br />
          <span className="text-accent">Copy any section</span> of a template
          and own it forever in your codebase.
        </p>

        <a
          href="#templates"
          className="btn mt-8 bg-mint text-white shadow-glow-green hover:bg-emerald-600"
        >
          {/* mask icon */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 8c0-1 8-3 10-3s10 2 10 3-1 7-4 7c-2 0-3-2-6-2s-4 2-6 2c-3 0-4-6-4-7Zm7 3a2 2 0 1 0 0-2 2 2 0 0 0 0 2Zm6 0a2 2 0 1 0 0-2 2 2 0 0 0 0 2Z" />
          </svg>
          Steal this template
        </a>

        <p className="mt-6 text-slate-300">
          Try out 🥷 thief mode and copy any section with a click!
        </p>

        <div className="mx-auto mt-12 max-w-4xl">
          <VideoPlayer src="/videos/thief-mode.mp4" accent="#8B9CF6" />
        </div>
      </div>
    </section>
  )
}
