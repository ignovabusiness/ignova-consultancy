/** The employee lifecycle as one loop (Join, Move, Leave, Return): the specialism page's picture. */
export function Lifecycle() {
  const font = "var(--font-manrope), Arial, sans-serif";
  return (
    <svg viewBox="0 0 600 460" role="img" aria-label="The employee lifecycle as a loop: join, move, leave, return">
      <defs>
        <radialGradient id="lifecycle-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff6d37" stopOpacity=".18" />
          <stop offset="1" stopColor="#ff6d37" stopOpacity="0" />
        </radialGradient>
        <marker id="lifecycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5 0 10z" fill="#c43d0f" />
        </marker>
      </defs>
      <circle cx="300" cy="230" r="215" fill="url(#lifecycle-glow)" />
      <circle cx="300" cy="230" r="150" fill="none" stroke="#dcdfe3" strokeWidth="2" />
      {["M300 80 A150 150 0 0 1 450 230", "M450 230 A150 150 0 0 1 300 380", "M300 380 A150 150 0 0 1 150 230", "M150 230 A150 150 0 0 1 300 80"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#c43d0f" strokeWidth="3" markerEnd="url(#lifecycle-arrow)" />
      ))}
      <g fontFamily={font} fontWeight="700" fontSize="17" fill="#1c1f24" textAnchor="middle">
        <rect x="240" y="48" width="120" height="60" rx="12" fill="#fff" stroke="#dcdfe3" />
        <text x="300" y="74">Join</text>
        <text x="300" y="94" fontSize="11" fontWeight="500" fill="#4a5059">ready on day one</text>
        <rect x="390" y="200" width="150" height="60" rx="12" fill="#fff" stroke="#dcdfe3" />
        <text x="465" y="226">Move</text>
        <text x="465" y="246" fontSize="11" fontWeight="500" fill="#4a5059">every change carried through</text>
        <rect x="240" y="350" width="120" height="60" rx="12" fill="#fff" stroke="#dcdfe3" />
        <text x="300" y="376">Leave</text>
        <text x="300" y="396" fontSize="11" fontWeight="500" fill="#4a5059">securely closed out</text>
        <rect x="60" y="200" width="150" height="60" rx="12" fill="#fff1ea" stroke="#c43d0f" />
        <text x="135" y="226" fill="#a0330c">Return</text>
        <text x="135" y="246" fontSize="11" fontWeight="500" fill="#a0330c">nothing left behind</text>
        <text x="300" y="224" fontSize="13" fontWeight="600" fill="#4a5059">One process,</text>
        <text x="300" y="244" fontSize="13" fontWeight="600" fill="#4a5059">start to finish</text>
      </g>
    </svg>
  );
}
