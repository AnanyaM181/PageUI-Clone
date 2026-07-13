const features = [
  {
    title: 'Easy Copy & Paste',
    text: "Simply pick your preferred components and paste them into your React codebase. That's it!",
    icon: (
      <path d="M9 4h6v3H9zM7 6H5v14h14V6h-2" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'Free Templates',
    text: 'Access a variety of professionally designed templates, inspired by the best in the industry.',
    icon: (
      <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'Thief Mode 🥷',
    text: 'Turn on Thief Mode to copy any section of a template with a single click. Steal like an artist!',
    icon: (
      <path d="M2 10c0-1 8-3 10-3s10 2 10 3-1 6-4 6c-2 0-3-2-6-2s-4 2-6 2c-3 0-4-5-4-6Z" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'React-Compatible',
    text: 'All Page UI components are made for React, making integration into your projects a breeze.',
    icon: (
      <path d="M12 3l2 5 5 .5-4 3.5 1.5 5L12 14l-4.5 3 1.5-5-4-3.5L10 8z" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'Based on Shadcn UI',
    text: 'Page UI is built on top of Shadcn UI & TailwindCSS. Take your favorite UI library to the next level.',
    icon: (
      <path d="M4 5h16v12H4zM8 21h8M9 9h6M9 13h4" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'Themeable',
    text: "All components are themeable, allowing you to match your brand's look and feel with ease.",
    icon: (
      <path d="M4 16l10-10 4 4-10 10H4v-4zM14 6l2-2 4 4-2 2" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'Dark mode',
    text: `Dark mode is built in and ready to use. No more "I shipped too late", you'll ship just in time.`,
    icon: (
      <path d="M20 13A8 8 0 1 1 11 4a6.5 6.5 0 0 0 9 9Z" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'World-Class Docs',
    text: 'Explore in-depth docs, props and code samples for each component. Or change themes straight in the docs.',
    icon: (
      <path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h4" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
  {
    title: 'Free and Open Source',
    text: "All templates and components are free to use and open source. We're in this together.",
    icon: (
      <path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9Z" strokeWidth="2" stroke="currentColor" fill="none" />
    ),
  },
]

export default function FeaturesGrid() {
  return (
    <section className="bg-night py-24">
      <div className="container-lg">
        <h2 className="heading text-4xl sm:text-5xl">
          Page UI is a new way to build landing pages
        </h2>
        <p className="mt-6 max-w-5xl text-lg text-slate-300">
          What's old is new again. Page UI is a fresh approach to creating
          landing pages inspired by Shadcn UI. Have complete control over your
          components by copying and pasting them into your codebase. No
          packages, no dependencies, no fuss. Just beautiful, high-converting
          landing pages.
        </p>

        <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-primary/80 text-purple-200">
                <svg width="26" height="26" viewBox="0 0 24 24">{f.icon}</svg>
              </span>
              <h3 className="heading mt-6 text-2xl">{f.title}</h3>
              <p className="mt-3 text-slate-300">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
