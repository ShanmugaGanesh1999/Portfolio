import { useId } from "react";

const featured = [
  "guarded-agent",
  "code-review-agent",
  "s-stack",
  "hybrid-rag",
];
const palettes = [
  ["#150907", "#b92e0a", "#ff692b", "#ffe8af"],
  ["#090e16", "#164798", "#4a96ff", "#e1fff8"],
  ["#1b101b", "#812039", "#fc6551", "#ffe2cf"],
  ["#10110a", "#636820", "#f8bf52", "#ffffe0"],
  ["#0b1315", "#15555a", "#5de0ba", "#e3fffc"],
];

// A print for each project without a photograph. The same id always gets the same print.
export default function ProjectCover({ project }) {
  const uid = useId();
  if (project.art) return <img src={`/portfolio/${project.art}.webp`} alt="" />;
  const seed = Array.from(project.id).reduce(
    (n, char) => (n * 31 + char.charCodeAt(0)) >>> 0,
    0,
  );
  const feature = featured.indexOf(project.id);
  const [base, glow, edge, light] =
    palettes[feature >= 0 ? 0 : seed % palettes.length];
  const shape = feature >= 0 ? feature : seed % 4;
  const twist = 55 + (seed % 125);
  return (
    <svg
      aria-hidden="true"
      viewBox="-150 -150 300 300"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={uid + "bg"} cx="20%" cy="105%" r="94%">
          <stop stopColor={glow} />
          <stop offset="1" stopColor={base} />
        </radialGradient>
        <linearGradient id={uid + "line"} x2="1" y2="1">
          <stop stopColor={light} />
          <stop offset=".36" stopColor={edge} />
          <stop offset=".64" stopColor={glow} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
      </defs>
      <rect
        x="-150"
        y="-150"
        width="300"
        height="300"
        fill={`url(#${uid}bg)`}
      />
      <g
        fill="none"
        stroke={`url(#${uid}line)`}
        strokeWidth="1.1"
        transform={`rotate(${(seed % 90) - 45})`}
      >
        {Array.from({ length: 80 }, (_, i) => {
          const t = i / 79 - 0.5;
          const angle = t * twist;
          if (shape === 0)
            return (
              <ellipse
                key={i}
                rx="119"
                ry="54"
                transform={`rotate(${t * 180}) translate(20 0)`}
              />
            );
          if (shape === 1)
            return (
              <rect
                key={i}
                x="-82"
                y="-82"
                width="164"
                height="164"
                rx="28"
                transform={`translate(0 ${t * 106}) rotate(${angle})`}
              />
            );
          if (shape === 2)
            return (
              <path
                key={i}
                d={`M-240 ${t * 164} C-74 ${-185 + t * 45} 74 ${185 + t * 45} 240 ${-t * 164}`}
              />
            );
          return (
            <ellipse
              key={i}
              rx="80"
              ry="36"
              transform={`translate(${Math.sin(t * 6) * 47} ${t * 215}) rotate(${angle})`}
            />
          );
        })}
      </g>
    </svg>
  );
}
