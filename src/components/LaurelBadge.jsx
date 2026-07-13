// Small award badge with laurel leaves, used in the hero
export default function LaurelBadge({ top, bottom }) {
  const Laurel = ({ flip }) => (
    <svg
      width="34"
      height="56"
      viewBox="0 0 34 56"
      fill="none"
      className={`text-yellow-600/80 ${flip ? 'scale-x-[-1]' : ''}`}
    >
      <path
        d="M28 4C14 12 8 26 10 42c1 6 4 10 8 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {[8, 16, 24, 32, 40].map((y, i) => (
        <ellipse
          key={y}
          cx={20 - i * 2}
          cy={y}
          rx="4.5"
          ry="2"
          transform={`rotate(-40 ${20 - i * 2} ${y})`}
          fill="currentColor"
        />
      ))}
    </svg>
  )

  return (
    <div className="flex items-center gap-1 text-yellow-600/90">
      <Laurel />
      <div className="text-center">
        <p className="text-xs font-semibold">{top}</p>
        <p className="font-display text-lg font-bold">{bottom}</p>
      </div>
      <Laurel flip />
    </div>
  )
}
