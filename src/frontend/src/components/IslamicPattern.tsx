export default function IslamicPattern() {
  return (
    <div
      className="fixed inset-0 pointer-events-none animate-geometric"
      style={{ zIndex: 0, transformOrigin: "center center", opacity: 0.6 }}
    >
      <svg
        aria-hidden="true"
        role="presentation"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          {/* 8-pointed star tile */}
          <pattern
            id="islamicTile"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer square */}
            <rect
              x="8"
              y="8"
              width="64"
              height="64"
              fill="none"
              stroke="rgba(201,168,76,0.1)"
              strokeWidth="0.5"
            />
            {/* Rotated square to form 8-pointed star */}
            <rect
              x="8"
              y="8"
              width="64"
              height="64"
              fill="rgba(201,168,76,0.04)"
              stroke="rgba(201,168,76,0.1)"
              strokeWidth="0.5"
              transform="rotate(45 40 40)"
            />
            {/* Inner octagon fill */}
            <polygon
              points="40,12 52,22 64,22 64,40 64,58 52,68 40,68 28,68 16,58 16,40 16,22 28,22"
              fill="rgba(201,168,76,0.03)"
              stroke="rgba(27,107,58,0.08)"
              strokeWidth="0.5"
            />
            {/* Center diamond */}
            <polygon
              points="40,26 54,40 40,54 26,40"
              fill="none"
              stroke="rgba(201,168,76,0.12)"
              strokeWidth="0.5"
            />
            {/* Center dot */}
            <circle cx="40" cy="40" r="2" fill="rgba(201,168,76,0.12)" />
            {/* Corner petals */}
            <circle
              cx="8"
              cy="8"
              r="4"
              fill="none"
              stroke="rgba(201,168,76,0.1)"
              strokeWidth="0.5"
            />
            <circle
              cx="72"
              cy="8"
              r="4"
              fill="none"
              stroke="rgba(201,168,76,0.1)"
              strokeWidth="0.5"
            />
            <circle
              cx="8"
              cy="72"
              r="4"
              fill="none"
              stroke="rgba(201,168,76,0.1)"
              strokeWidth="0.5"
            />
            <circle
              cx="72"
              cy="72"
              r="4"
              fill="none"
              stroke="rgba(201,168,76,0.1)"
              strokeWidth="0.5"
            />
          </pattern>

          {/* Emerald accent tile */}
          <pattern
            id="emeraldTile"
            x="40"
            y="40"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="60,5 75,30 103,30 82,47 91,74 60,57 29,74 38,47 17,30 45,30"
              fill="none"
              stroke="rgba(27,107,58,0.07)"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>

        {/* Base tile layer */}
        <rect width="100%" height="100%" fill="url(#islamicTile)" />
        {/* Emerald overlay layer */}
        <rect width="100%" height="100%" fill="url(#emeraldTile)" />
      </svg>
    </div>
  );
}
