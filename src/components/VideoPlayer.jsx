/**
 * Video block that autoplays silently on loop (like real landing pages).
 * Put your mp4 files in /public/videos and pass src="/videos/demo.mp4".
 */
export default function VideoPlayer({ src }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-950 via-night-card to-night shadow-2xl">
      <video
        src={src}
        className="aspect-video w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  )
}