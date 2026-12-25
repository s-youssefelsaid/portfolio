import type { Project } from '../content/portfolio';

/* Schematic diagrams of each project's architecture, drawn from the project descriptions.
   They show structure only: no data, scores or interface is depicted. */

const C = {
  surface: '#160D24',
  surface2: '#100B19',
  line: 'rgba(168,85,247,0.28)',
  lineSoft: 'rgba(168,85,247,0.16)',
  text: '#F5F3FF',
  muted: '#B0A8BD',
  soft: '#C084FC',
  electric: '#A855F7',
};

function Node({
  x,
  y,
  w,
  h = 46,
  label,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={accent ? 'rgba(88,28,135,0.45)' : C.surface}
        stroke={accent ? C.soft : C.line}
        strokeWidth="1"
      />
      <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 4} textAnchor="middle" fill={C.text} fontSize="12.5" fontWeight="500">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fill={C.muted} fontSize="10">
          {sub}
        </text>
      )}
    </g>
  );
}

function Wire({ d, active = true }: { d: string; active?: boolean }) {
  return (
    <>
      <path d={d} fill="none" stroke={C.lineSoft} strokeWidth="1.2" />
      {active && <path d={d} fill="none" stroke={C.soft} strokeWidth="1.2" className="flow" opacity="0.85" />}
    </>
  );
}

function Grid({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-dots`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(168,85,247,0.14)" />
        </pattern>
        <radialGradient id={`${id}-glow`} cx="70%" cy="20%" r="80%">
          <stop offset="0" stopColor="#581C87" stopOpacity="0.55" />
          <stop offset="1" stopColor="#09070F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="440" fill={C.surface2} />
      <rect width="640" height="440" fill={`url(#${id}-glow)`} />
      <rect width="640" height="440" fill={`url(#${id}-dots)`} />
    </>
  );
}

function Caption({ text }: { text: string }) {
  return (
    <text x="44" y="404" fill={C.muted} fontSize="10.5" letterSpacing="0.02em">
      {text}
    </text>
  );
}

function SocDiagram({ uid }: { uid: string }) {
  const models = ['LightGBM', 'XGBoost', 'CatBoost'];
  return (
    <>
      <Grid id={uid} />
      {/* traffic stack */}
      <g>
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x="44" y={96 + i * 18} width={96 - (i % 3) * 14} height="8" rx="4" fill={i === 5 ? C.soft : 'rgba(176,168,189,0.22)'} />
        ))}
        <text x="44" y="80" fill={C.text} fontSize="12.5" fontWeight="500">CICIDS2017</text>
        <text x="44" y="282" fill={C.muted} fontSize="10">~1M flow records</text>
      </g>
      <Wire d="M146 176 H160" />
      <Node x={160} y={153} w={92} label="SMOTE" sub="rebalance" />
      <Wire d="M252 176 C270 176 270 96 290 96" />
      <Wire d="M252 176 H290" />
      <Wire d="M252 176 C270 176 270 256 290 256" />
      {models.map((m, i) => (
        <Node key={m} x={290} y={73 + i * 80} w={110} label={m} />
      ))}
      <Wire d="M400 96 C420 96 420 176 440 176" />
      <Wire d="M400 176 H440" />
      <Wire d="M400 256 C420 256 420 176 440 176" />
      <Node x={440} y={150} w={96} h={52} label="Ensemble" sub="+ threshold" accent />
      {/* isolation forest */}
      <Node x={290} y={318} w={110} label="Isolation Forest" sub="anomaly signal" />
      <Wire d="M400 341 C430 341 470 300 488 202" />
      {/* alerts */}
      <Wire d="M536 176 H550" />
      <g>
        {[60, 46, 32].map((w, i) => (
          <rect key={i} x={552} y={150 + i * 18} width={w} height="10" rx="5" fill={i === 0 ? C.soft : i === 1 ? C.electric : 'rgba(168,85,247,0.45)'} />
        ))}
        <text x="552" y="226" fill={C.text} fontSize="11" fontWeight="500">Alerts</text>
        <text x="552" y="241" fill={C.muted} fontSize="10">by severity</text>
      </g>
      <Caption text="Schematic: binary intrusion detection pipeline" />
    </>
  );
}

function NidsDiagram({ uid }: { uid: string }) {
  const layers = [
    { x: 120, n: 7, label: 'Encoded features' },
    { x: 260, n: 6, label: '' },
    { x: 380, n: 5, label: '' },
    { x: 500, n: 1, label: 'Normal / attack' },
  ];
  const ys = (n: number) => Array.from({ length: n }, (_, i) => 200 + (i - (n - 1) / 2) * 38);
  return (
    <>
      <Grid id={uid} />
      <text x="44" y="56" fill={C.text} fontSize="12.5" fontWeight="500">NSL-KDD</text>
      <text x="44" y="72" fill={C.muted} fontSize="10">connection records</text>
      {/* edges */}
      {layers.slice(0, -1).map((l, li) => {
        const next = layers[li + 1];
        return ys(l.n).flatMap((y1, a) =>
          ys(next.n).map((y2, b) => (
            <line
              key={`${li}-${a}-${b}`}
              x1={l.x}
              y1={y1}
              x2={next.x}
              y2={y2}
              stroke={(a + b) % 5 === 0 ? 'rgba(192,132,252,0.45)' : 'rgba(168,85,247,0.12)'}
              strokeWidth="1"
            />
          )),
        );
      })}
      {/* nodes */}
      {layers.map((l, li) =>
        ys(l.n).map((y, i) => (
          <circle
            key={`${li}-${i}`}
            cx={l.x}
            cy={y}
            r={li === layers.length - 1 ? 13 : 8}
            fill={li === layers.length - 1 ? 'rgba(88,28,135,0.6)' : C.surface}
            stroke={li === layers.length - 1 ? C.soft : C.line}
          />
        )),
      )}
      <text x={320} y={348} textAnchor="middle" fill={C.muted} fontSize="10">
        Hidden layers
      </text>
      {layers.filter((l) => l.label).map((l) => (
        <text key={l.x} x={l.x} y={348} textAnchor="middle" fill={C.muted} fontSize="10">
          {l.label}
        </text>
      ))}
      <Wire d="M52 200 H104" />
      {/* training controls */}
      <g>
        <rect x="416" y="44" width="180" height="58" rx="10" fill={C.surface} stroke={C.line} />
        <text x="432" y="68" fill={C.text} fontSize="11.5" fontWeight="500">Class weighting</text>
        <text x="432" y="88" fill={C.text} fontSize="11.5" fontWeight="500">Early stopping</text>
        <circle cx="582" cy="64" r="3" fill={C.soft} />
        <circle cx="582" cy="84" r="3" fill={C.soft} />
      </g>
      <Caption text="Schematic: neural network classifier (TensorFlow / Keras)" />
    </>
  );
}

function IotDiagram({ uid }: { uid: string }) {
  return (
    <>
      <Grid id={uid} />
      {/* device */}
      <g>
        <rect x="44" y="70" width="116" height="88" rx="12" fill={C.surface} stroke={C.line} />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={56 + i * 16} y="80" width="8" height="4" rx="1" fill="rgba(176,168,189,0.35)" />
        ))}
        <rect x="82" y="100" width="40" height="34" rx="4" fill="none" stroke={C.soft} />
        <text x="102" y="150" textAnchor="middle" fill={C.text} fontSize="11.5" fontWeight="500">Raspberry Pi 4</text>
        <text x="44" y="186" fill={C.muted} fontSize="10">~5,400 sensor readings</text>
      </g>
      <Wire d="M160 114 H200" />
      <Node x={200} y={91} w={104} label="MQTT" sub="messaging" />
      <Wire d="M304 114 H348" />
      <Node x={348} y={91} w={110} label="Node-RED" sub="flows" />
      <Wire d="M403 137 V180 C403 200 380 214 340 214 H300 C270 214 252 230 252 252" />
      <Node x={176} y={252} w={152} label="Time-series" sub="feature engineering" />
      <Wire d="M328 275 H372" />
      <Node x={372} y={252} w={130} label="Isolation Forest" sub="hybrid detection" accent />
      <Wire d="M502 275 H540" />
      <g>
        <circle cx="568" cy="275" r="22" fill="none" stroke={C.soft} />
        <circle cx="568" cy="275" r="5" fill={C.text} />
        <text x="568" y="320" textAnchor="middle" fill={C.text} fontSize="11" fontWeight="500">Anomaly</text>
        <text x="568" y="335" textAnchor="middle" fill={C.muted} fontSize="10">flagged</text>
      </g>
      <Caption text="Schematic: real-time IoT anomaly detection" />
    </>
  );
}

export function ProjectVisual({ project, className = '', uid = 'v' }: { project: Project; className?: string; uid?: string }) {
  if (project.image) {
    return (
      <img
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full ${project.visual === 'app' ? 'object-cover object-left-top' : 'object-contain'} ${className}`}
      />
    );
  }
  const title = `${project.shortTitle} architecture diagram`;
  return (
    <svg viewBox="0 0 640 440" role="img" aria-label={title} className={`diagram h-full w-full ${className}`}>
      <title>{title}</title>
      {project.visual === 'soc' && <SocDiagram uid={`${uid}-soc`} />}
      {project.visual === 'nids' && <NidsDiagram uid={`${uid}-nids`} />}
      {project.visual === 'iot' && <IotDiagram uid={`${uid}-iot`} />}
    </svg>
  );
}
