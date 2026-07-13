export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-purple-700 text-white">
      <div className="container-lg flex flex-col sm:flex-row items-center justify-between gap-3 py-3">
        <p className="text-sm sm:text-base">
          <span className="font-bold">New!</span> An AI that builds
          production-ready websites using Page UI.
        </p>
        <a
          href="#"
          className="shrink-0 rounded-lg bg-black px-5 py-2 text-sm font-semibold shadow-lg hover:bg-slate-900 transition"
        >
          Try Page AI &rarr;
        </a>
      </div>
    </div>
  )
}
