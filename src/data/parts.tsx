import type { Part } from "../types";
import { angles, Svg } from "./art";
import { MORE_PARTS } from "./parts-more";

const camLobes = [30, 55, 85, 110, 140, 165];
const crankThrows = [45, 85, 125, 165];

export const PARTS: Part[] = [
  {
    id: "spark-plug",
    name: "Spark plug",
    system: "Ignition",
    fact: "Makes a tiny spark that lights the fuel inside the engine. Those little explosions are what make power.",
    art: (
      <Svg>
        <rect x="94" y="10" width="12" height="14" fill="#b8bcc2" />
        <rect x="84" y="24" width="32" height="60" rx="6" fill="#f1efe9" />
        {[36, 46, 56, 66].map((y) => <line key={y} x1="84" x2="116" y1={y} y2={y} stroke="#c9c5bb" strokeWidth="2" />)}
        <rect x="88" y="84" width="24" height="10" fill="#f1efe9" />
        <rect x="74" y="94" width="52" height="26" fill="#9aa0a6" />
        {[87, 100, 113].map((x) => <line key={x} x1={x} x2={x} y1="94" y2="120" stroke="#7d838a" strokeWidth="2" />)}
        <rect x="78" y="120" width="44" height="5" fill="#6b7075" />
        <rect x="82" y="125" width="36" height="45" fill="#a9afb5" />
        {[128, 134, 140, 146, 152, 158, 164].map((y) => <line key={y} x1="82" x2="118" y1={y + 4} y2={y} stroke="#7d838a" strokeWidth="2" />)}
        <rect x="98" y="170" width="4" height="10" fill="#555" />
        <path d="M114 170 L114 186 L100 186" stroke="#777" strokeWidth="4" fill="none" />
      </Svg>
    ),
  },
  {
    id: "piston",
    name: "Piston",
    system: "Engine",
    fact: "A metal plug that gets shoved down each time fuel burns inside the engine. That push is what ends up turning your wheels.",
    art: (
      <Svg>
        <polygon points="90,100 110,100 118,178 82,178" fill="#8d939a" />
        <circle cx="100" cy="178" r="18" fill="#8d939a" />
        <circle cx="100" cy="178" r="9" fill="#2b2f36" />
        <rect x="50" y="30" width="100" height="110" rx="6" fill="#c3c7cc" />
        {[44, 52, 60].map((y) => <line key={y} x1="50" x2="150" y1={y} y2={y} stroke="#6b7075" strokeWidth="3" />)}
        <circle cx="100" cy="100" r="12" fill="#7d838a" stroke="#555" strokeWidth="2" />
      </Svg>
    ),
  },
  {
    id: "brake-rotor",
    name: "Brake rotor & caliper",
    system: "Brakes",
    fact: "The shiny disc spins with your wheel. When you press the brake pedal, the red clamp (the caliper) squeezes it to slow you down.",
    art: (
      <Svg>
        <circle cx="100" cy="100" r="80" fill="#9aa0a6" stroke="#6b7075" strokeWidth="3" />
        {angles(12).map((a, i) => <circle key={i} cx={100 + 60 * Math.cos(a)} cy={100 + 60 * Math.sin(a)} r="3" fill="#555" />)}
        <circle cx="100" cy="100" r="38" fill="#7d838a" />
        <circle cx="100" cy="100" r="14" fill="#2b2f36" />
        {angles(5, -Math.PI / 2).map((a, i) => <circle key={i} cx={100 + 26 * Math.cos(a)} cy={100 + 26 * Math.sin(a)} r="4" fill="#2b2f36" />)}
        <path d="M150 37.6 A80 80 0 0 1 150 162.4" stroke="#d62828" strokeWidth="26" fill="none" strokeLinecap="round" />
      </Svg>
    ),
  },
  {
    id: "camshaft",
    name: "Camshaft",
    system: "Engine",
    fact: "A spinning rod with bumps on it. Each bump pushes open a little door (a valve) that lets air into or out of the engine.",
    art: (
      <Svg>
        <rect x="10" y="94" width="180" height="12" fill="#a9afb5" />
        {camLobes.map((x, i) => (
          <path
            key={x}
            fill="#8d939a"
            d={i % 2 === 0
              ? `M${x - 8} 100 a8 8 0 0 0 16 0 L${x + 4} 78 a4 4 0 0 0 -8 0 Z`
              : `M${x - 8} 100 a8 8 0 0 1 16 0 L${x + 4} 122 a4 4 0 0 1 -8 0 Z`}
          />
        ))}
        {[18, 70, 125, 182].map((x) => <rect key={x} x={x - 5} y="86" width="10" height="28" rx="2" fill="#c3c7cc" />)}
      </Svg>
    ),
  },
  {
    id: "crankshaft",
    name: "Crankshaft",
    system: "Engine",
    fact: "Turns the pistons' up-and-down pumping into spinning, like your legs pushing bike pedals around.",
    art: (
      <Svg>
        <rect x="4" y="76" width="12" height="48" rx="2" fill="#9aa0a6" />
        <rect x="16" y="94" width="178" height="12" fill="#a9afb5" />
        {crankThrows.map((x, i) => {
          const up = i % 2 === 0;
          return (
            <g key={x}>
              <rect x={x - 14} y={up ? 56 : 94} width="8" height="50" rx="4" fill="#8d939a" />
              <rect x={x + 6} y={up ? 56 : 94} width="8" height="50" rx="4" fill="#8d939a" />
              <rect x={x - 6} y={up ? 60 : 128} width="12" height="12" fill="#c3c7cc" />
            </g>
          );
        })}
      </Svg>
    ),
  },
  {
    id: "radiator",
    name: "Radiator",
    system: "Cooling",
    fact: "Engines get really hot. Liquid carries that heat here, and air blowing through the thin metal fins cools it off.",
    art: (
      <Svg>
        <rect x="40" y="40" width="120" height="110" fill="#8d939a" />
        {Array.from({ length: 19 }, (_, i) => 43 + i * 6).map((x) => <line key={x} x1={x} x2={x} y1="40" y2="150" stroke="#6b7075" strokeWidth="2" />)}
        <rect x="25" y="35" width="18" height="120" rx="4" fill="#2f3540" />
        <rect x="157" y="35" width="18" height="120" rx="4" fill="#2f3540" />
        <circle cx="34" cy="32" r="7" fill="#c3c7cc" />
        <rect x="5" y="55" width="22" height="12" rx="6" fill="#1c1f24" />
        <rect x="173" y="125" width="22" height="12" rx="6" fill="#1c1f24" />
      </Svg>
    ),
  },
  {
    id: "alternator",
    name: "Alternator",
    system: "Electrical",
    fact: "A small generator the engine spins with a belt. It powers your lights and radio and recharges the battery.",
    art: (
      <Svg>
        <circle cx="45" cy="60" r="12" fill="#a9afb5" /><circle cx="45" cy="60" r="4" fill="#2b2f36" />
        <circle cx="168" cy="150" r="12" fill="#a9afb5" /><circle cx="168" cy="150" r="4" fill="#2b2f36" />
        <circle cx="105" cy="100" r="60" fill="#b8bcc2" stroke="#8d939a" strokeWidth="3" />
        {angles(14).map((a, i) => (
          <line key={i} x1={105 + 30 * Math.cos(a)} y1={100 + 30 * Math.sin(a)} x2={105 + 52 * Math.cos(a)} y2={100 + 52 * Math.sin(a)} stroke="#6b7075" strokeWidth="5" strokeLinecap="round" />
        ))}
        <circle cx="105" cy="100" r="22" fill="#3a3f47" />
        {[18, 14, 10].map((r) => <circle key={r} cx="105" cy="100" r={r} fill="none" stroke="#5a616b" strokeWidth="1.5" />)}
        <circle cx="105" cy="100" r="4" fill="#9aa0a6" />
      </Svg>
    ),
  },
  {
    id: "oil-filter",
    name: "Oil filter",
    system: "Lubrication",
    fact: "Oil keeps the engine's metal parts from grinding against each other. This filter catches dirt so the oil stays clean.",
    art: (
      <Svg>
        <rect x="60" y="40" width="80" height="120" rx="10" fill="#1f4ea8" />
        <ellipse cx="100" cy="42" rx="40" ry="8" fill="#2a5fc4" />
        <rect x="60" y="80" width="80" height="30" fill="#f2c230" />
        <rect x="56" y="156" width="88" height="10" rx="2" fill="#8d939a" />
        <rect x="62" y="166" width="76" height="5" fill="#111" />
      </Svg>
    ),
  },
  {
    id: "throttle-body",
    name: "Throttle body",
    system: "Air & Fuel",
    fact: "Pressing the gas pedal opens this flap. More air in lets the engine burn more fuel, so the car speeds up.",
    art: (
      <Svg>
        <rect x="40" y="40" width="120" height="120" rx="12" fill="#b8bcc2" />
        {[[55, 55], [145, 55], [55, 145], [145, 145]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#2b2f36" />)}
        <circle cx="100" cy="100" r="45" fill="#2b2f36" />
        <ellipse cx="100" cy="100" rx="43" ry="12" fill="#9aa0a6" />
        <line x1="55" x2="145" y1="100" y2="100" stroke="#6b7075" strokeWidth="4" />
        <rect x="160" y="70" width="28" height="60" rx="6" fill="#2f3540" />
        <rect x="170" y="62" width="12" height="10" fill="#3d4450" />
      </Svg>
    ),
  },
  {
    id: "ignition-coil",
    name: "Ignition coil",
    system: "Ignition",
    fact: "Your car battery is only 12 volts. The coil boosts that to thousands of volts so the spark plug can spark.",
    art: (
      <Svg>
        <rect x="28" y="52" width="34" height="16" rx="6" fill="#8d939a" />
        <circle cx="38" cy="60" r="4" fill="#2b2f36" />
        <rect x="55" y="40" width="90" height="55" rx="6" fill="#2f3540" />
        {[52, 62, 72, 82].map((y) => <line key={y} x1="62" x2="138" y1={y} y2={y} stroke="#3d4450" strokeWidth="3" />)}
        <rect x="145" y="55" width="24" height="22" rx="3" fill="#3d4450" />
        <rect x="92" y="95" width="16" height="12" fill="#1c1f24" />
        <path d="M100 107 C100 140 140 140 140 170" stroke="#1c1f24" strokeWidth="9" fill="none" />
        <rect x="130" y="165" width="20" height="28" rx="5" fill="#1c1f24" />
      </Svg>
    ),
  },
  ...MORE_PARTS,
];

/** Real part names that are never the answer, mixed into the wrong choices. */
export const DISTRACTORS = [
  "Intake manifold", "Catalytic converter", "Strut", "Tie rod", "Brake booster",
  "Fuel pump", "Head gasket", "Drive shaft", "Ball joint", "Mass airflow sensor",
];
