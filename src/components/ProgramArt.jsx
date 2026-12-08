function TrainingMotif() {
  const heights = [50, 80, 110, 140];
  return (
    <g>
      {heights.map((h, i) => (
        <rect
          key={i}
          x={120 + i * 45}
          y={195 - h}
          width="32"
          height={h}
          rx="6"
          fill="#fff"
          opacity={0.55 + i * 0.15}
        />
      ))}
      <polyline
        points="108,150 168,112 212,128 288,62"
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="266,60 290,60 290,84"
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function LeadershipMotif() {
  return (
    <g>
      <polygon points="30,205 150,95 220,165 270,125 390,205" fill="#fff" opacity="0.3" />
      <polygon points="105,205 200,112 295,205" fill="#fff" opacity="0.6" />
      <line x1="200" y1="112" x2="200" y2="48" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <polygon points="204,50 252,65 204,82" fill="#fff" />
    </g>
  );
}

function EntrepreneurshipMotif() {
  return (
    <g>
      <path d="M200 38 C232 70 234 120 216 152 L184 152 C166 120 168 70 200 38Z" fill="#fff" />
      <circle cx="200" cy="95" r="14" fill="#2d5f73" />
      <path d="M184 128 L156 162 L184 156Z" fill="#caffa6" />
      <path d="M216 128 L244 162 L216 156Z" fill="#caffa6" />
      <path d="M189 156 Q200 205 211 156Z" fill="#f9a825" />
    </g>
  );
}

function CareerMotif() {
  return (
    <g>
      <rect x="130" y="100" width="140" height="92" rx="14" fill="#fff" />
      <path
        d="M175 100 V86 a10 10 0 0 1 10-10 h30 a10 10 0 0 1 10 10 V100"
        fill="none"
        stroke="#fff"
        strokeWidth="8"
      />
      <rect x="130" y="136" width="140" height="10" fill="#d9822b" opacity="0.35" />
      <rect x="187" y="130" width="26" height="22" rx="5" fill="#d9822b" />
      {[0, 1, 2].map((i) => (
        <polyline
          key={i}
          points="300,150 322,128 344,150"
          transform={`translate(0 ${-i * 22})`}
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={1 - i * 0.3}
        />
      ))}
    </g>
  );
}

function CommunityMotif() {
  const points = [
    [200, 58],
    [286, 116],
    [254, 198],
    [146, 198],
    [114, 116],
  ];
  return (
    <g>
      {points.map(([x, y], i) => (
        <line
          key={`l${i}`}
          x1={x}
          y1={y}
          x2="200"
          y2="130"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />
      ))}
      {points.map(([x, y], i) => (
        <circle key={`n${i}`} cx={x} cy={y} r="17" fill="#fff" />
      ))}
      <circle cx="200" cy="130" r="27" fill="#fff" />
    </g>
  );
}

function TechnologyMotif() {
  return (
    <g fill="none" stroke="#caffa6" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="150,84 104,126 150,168" />
      <polyline points="250,84 296,126 250,168" />
      <line x1="216" y1="76" x2="184" y2="176" stroke="#fff" />
      <rect x="312" y="146" width="14" height="30" rx="3" fill="#caffa6" stroke="none" />
    </g>
  );
}

const scenes = {
  "Training & Development": { from: "#6fc3de", to: "#2d7f9c", Motif: TrainingMotif },
  Leadership: { from: "#86d37a", to: "#2f8f5a", Motif: LeadershipMotif },
  Entrepreneurship: { from: "#2d5f73", to: "#204654", Motif: EntrepreneurshipMotif },
  "Career Development": { from: "#f2b84b", to: "#d9822b", Motif: CareerMotif },
  "Community Engagement": { from: "#5fb7d4", to: "#6fcf8f", Motif: CommunityMotif },
  "Technology & Innovation": { from: "#204654", to: "#0f1f26", Motif: TechnologyMotif },
};

function ProgramArt({ category }) {
  const { from, to, Motif } = scenes[category] || scenes["Training & Development"];

  return (
    <div
      className="h-full w-full"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full"
      >
        <circle cx="70" cy="60" r="26" fill="#fff" opacity="0.18" />
        <circle cx="342" cy="56" r="16" fill="#fff" opacity="0.18" />
        <circle cx="332" cy="192" r="34" fill="#fff" opacity="0.18" />
        <circle cx="58" cy="190" r="12" fill="#fff" opacity="0.18" />
        <Motif />
      </svg>
    </div>
  );
}

export default ProgramArt;
