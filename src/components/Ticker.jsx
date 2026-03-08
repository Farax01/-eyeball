const ITEMS = [
  'We Need Your Eyes', '$EYEBALL', 'Scan To Earn', 'Proof of Eyeball',
  'Stare Into The Orb', 'Your Iris Is Your Wallet', 'Not Financial Advice',
  '$EYEBALL', '12.8M Eyes Scanned', 'Join The Cult', 'This Is Real Life',
]

export default function Ticker({ dark = true }) {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="ticker-wrap" style={!dark ? { background: 'var(--ink)', color: 'var(--bg)' } : {}}>
      <div className="ticker-inner">
        {doubled.map((item, i) => (
          <span className="ticker-item" key={i}>
            <span className="ticker-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
