interface CourseworkSvgArtProps {
  kind: "cifar" | "emoji" | "vqa" | "tunneling";
}

export function CourseworkSvgArt({ kind }: CourseworkSvgArtProps) {
  if (kind === "cifar") {
    return (
      <svg
        viewBox="0 0 640 360"
        className="aspect-video w-full bg-[#121314]"
        role="img"
        aria-label="Lifelong with Prototypes EfficientNet cluster diagram"
      >
        <rect width="640" height="360" fill="#121314" />
        <g stroke="rgba(229,229,229,0.12)" strokeWidth="1">
          <line x1="80" y1="60" x2="80" y2="300" />
          <line x1="200" y1="60" x2="200" y2="300" />
          <line x1="320" y1="60" x2="320" y2="300" />
          <line x1="440" y1="60" x2="440" y2="300" />
          <line x1="560" y1="60" x2="560" y2="300" />
          <line x1="60" y1="120" x2="580" y2="120" />
          <line x1="60" y1="240" x2="580" y2="240" />
        </g>
        <circle cx="190" cy="145" r="58" fill="rgba(0,112,209,0.14)" stroke="#0070d1" strokeWidth="2" />
        <circle cx="430" cy="205" r="64" fill="rgba(83,177,255,0.1)" stroke="#53b1ff" strokeWidth="2" />
        <circle cx="320" cy="120" r="42" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        <line x1="190" y1="145" x2="320" y2="120" stroke="#53b1ff" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="320" y1="120" x2="430" y2="205" stroke="#53b1ff" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="190" cy="145" r="8" fill="#0070d1" />
        <circle cx="430" cy="205" r="8" fill="#53b1ff" />
        <circle cx="320" cy="120" r="7" fill="#ffffff" />
      </svg>
    );
  }

  if (kind === "emoji") {
    return (
      <svg
        viewBox="0 0 640 360"
        className="aspect-video w-full bg-[#121314]"
        role="img"
        aria-label="Multi-modal LSTM, GRU, and deep feature fusion architecture"
      >
        <rect width="640" height="360" fill="#121314" />
        {[95, 180, 265].map((y, idx) => (
          <g key={y}>
            <rect
              x="76"
              y={y - 24}
              width="124"
              height="48"
              rx="8"
              fill="#181818"
              stroke={idx === 1 ? "#0070d1" : "rgba(229,229,229,0.25)"}
              strokeWidth="1.5"
            />
            <path
              d={`M 200 ${y} C 280 ${y}, 310 180, 390 180`}
              fill="none"
              stroke={idx === 1 ? "#0070d1" : "#53b1ff"}
              strokeWidth="2"
              opacity={idx === 1 ? "1" : "0.65"}
            />
          </g>
        ))}
        <rect x="390" y="138" width="174" height="84" rx="8" fill="rgba(0,112,209,0.18)" stroke="#0070d1" strokeWidth="2" />
        <circle cx="477" cy="180" r="14" fill="#0070d1" />
        <circle cx="477" cy="180" r="28" fill="none" stroke="#53b1ff" strokeWidth="1.5" opacity="0.6" />
      </svg>
    );
  }

  if (kind === "vqa") {
    return (
      <svg
        viewBox="0 0 640 360"
        className="aspect-video w-full bg-[#121314]"
        role="img"
        aria-label="Variational quantum ansatz circuit wires and gates"
      >
        <rect width="640" height="360" fill="#121314" />
        {[100, 180, 260].map((y) => (
          <line key={y} x1="70" y1={y} x2="570" y2={y} stroke="rgba(229,229,229,0.28)" strokeWidth="2" />
        ))}
        <rect x="130" y="76" width="48" height="48" rx="8" fill="#181818" stroke="#53b1ff" strokeWidth="2" />
        <rect x="130" y="156" width="48" height="48" rx="8" fill="#181818" stroke="#53b1ff" strokeWidth="2" />
        <rect x="130" y="236" width="48" height="48" rx="8" fill="#181818" stroke="#53b1ff" strokeWidth="2" />
        <line x1="270" y1="100" x2="270" y2="180" stroke="#0070d1" strokeWidth="3" />
        <circle cx="270" cy="100" r="8" fill="#0070d1" />
        <circle cx="270" cy="180" r="14" fill="#121314" stroke="#0070d1" strokeWidth="3" />
        <line x1="370" y1="180" x2="370" y2="260" stroke="#0070d1" strokeWidth="3" />
        <circle cx="370" cy="180" r="8" fill="#0070d1" />
        <circle cx="370" cy="260" r="14" fill="#121314" stroke="#0070d1" strokeWidth="3" />
        <rect x="462" y="76" width="56" height="48" rx="8" fill="#0070d1" />
        <rect x="462" y="156" width="56" height="48" rx="8" fill="#0070d1" />
        <rect x="462" y="236" width="56" height="48" rx="8" fill="#0070d1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 360"
      className="aspect-video w-full bg-[#121314]"
      role="img"
      aria-label="Quantum wave packet tunneling through potential barriers"
    >
      <rect width="640" height="360" fill="#121314" />
      <rect x="250" y="72" width="38" height="216" fill="rgba(255,255,255,0.08)" stroke="rgba(229,229,229,0.3)" strokeWidth="1.5" />
      <rect x="352" y="72" width="38" height="216" fill="rgba(255,255,255,0.08)" stroke="rgba(229,229,229,0.3)" strokeWidth="1.5" />
      <path
        d="M 40 245 Q 110 245 140 165 T 210 185 T 268 215 T 320 140 T 372 220 T 450 205 T 590 245"
        fill="none"
        stroke="#0070d1"
        strokeWidth="3.5"
      />
      <path
        d="M 40 245 Q 120 245 155 190 T 250 230 T 352 225 T 490 235 T 590 245"
        fill="none"
        stroke="#53b1ff"
        strokeWidth="2"
        opacity="0.7"
      />
    </svg>
  );
}
