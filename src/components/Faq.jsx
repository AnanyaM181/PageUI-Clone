import { useState } from 'react'

const faqs = [
  {
    q: "What makes Page UI's landing page components unique?",
    a: 'Page UI components are designed specifically for landing pages that convert. They are copy-paste friendly, themeable and built on top of Shadcn UI and TailwindCSS.',
  },
  {
    q: 'Do I need specific coding skills to use Page UI?',
    a: 'Basic knowledge of React and TailwindCSS is enough. You simply copy the component code into your project and customize the props and styles.',
  },
  {
    q: 'Can I customize Page UI templates to match my brand?',
    a: 'Yes! Every component is fully themeable. You can change colors, fonts and spacing through Tailwind configuration to match your brand.',
  },
  {
    q: 'Are Page UI components responsive?',
    a: 'Absolutely. All components are built mobile-first and look great on any screen size out of the box.',
  },
  {
    q: 'Is this really free?',
    a: 'Yes — all templates and components are free to use and open source.',
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-6 text-left"
      >
        <span className="heading text-xl sm:text-2xl">{q}</span>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`shrink-0 text-slate-300 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && <p className="pb-6 text-slate-300">{a}</p>}
    </div>
  )
}

export default function Faq() {
  return (
    <section className="bg-night-soft py-24">
      <div className="container-lg max-w-5xl">
        <h2 className="heading text-4xl sm:text-5xl">
          Frequently Asked Questions About Page UI
        </h2>
        <p className="mt-6 text-lg text-slate-300">
          We've collected some of the most common queries about our robust
          landing page components and templates to help you better understand
          what Page UI offers.
        </p>
        <div className="mt-12">
          {faqs.map((f) => (
            <FaqItem key={f.q} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}
