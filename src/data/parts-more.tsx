import type { Part } from "../types";
import { angles, hexPoints, polar, Svg } from "./art";

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

export const MORE_PARTS: Part[] = [
  {
    id: "battery",
    name: "Battery",
    system: "Electrical",
    fact: "Stores electricity to start the car, and to run things like the lights when the engine is off.",
    art: (
      <Svg>
        <rect x="55" y="46" width="18" height="16" fill="#c9a227" />
        <rect x="127" y="46" width="18" height="16" fill="#c9a227" />
        <rect x="53" y="40" width="22" height="9" rx="3" fill="#d62828" />
        <rect x="125" y="40" width="22" height="9" rx="3" fill="#1c1f24" />
        <rect x="35" y="64" width="130" height="96" rx="6" fill="#3d4450" />
        <rect x="35" y="60" width="130" height="20" rx="4" fill="#4a525e" />
        <text x="64" y="104" fontSize="22" fontWeight="700" fill="#e6e6e6" textAnchor="middle">+</text>
        <text x="136" y="104" fontSize="22" fontWeight="700" fill="#e6e6e6" textAnchor="middle">−</text>
        <rect x="50" y="118" width="100" height="24" rx="3" fill="#f2c230" />
      </Svg>
    ),
  },
  {
    id: "tire",
    name: "Tire",
    system: "Wheels & Tires",
    fact: "The rubber that touches the road. Its grooves (the tread) push water away so you don't slide.",
    art: (
      <Svg>
        <circle cx="100" cy="100" r="82" fill="#16181c" />
        {angles(28).map((a, i) => {
          const p1 = polar(100, 100, 70, a), p2 = polar(100, 100, 82, a);
          return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#2b2f36" strokeWidth="5" />;
        })}
        <circle cx="100" cy="100" r="50" fill="#b8bcc2" />
        {angles(5, -Math.PI / 2).map((a, i) => {
          const p = polar(100, 100, 46, a);
          return <line key={i} x1="100" y1="100" x2={p.x} y2={p.y} stroke="#8d939a" strokeWidth="10" strokeLinecap="round" />;
        })}
        <circle cx="100" cy="100" r="12" fill="#6b7075" />
      </Svg>
    ),
  },
  {
    id: "brake-pads",
    name: "Brake pads",
    system: "Brakes",
    fact: "They press against the spinning brake disc to slow the car. They wear down over time and get replaced.",
    art: (
      <Svg>
        {[0, 62].map((dy) => (
          <g key={dy} transform={`translate(0 ${dy})`}>
            <path d="M30 62 Q100 28 170 62 L170 96 Q100 66 30 96 Z" fill="#9aa0a6" />
            <path d="M40 70 Q100 40 160 70 L160 92 Q100 64 40 92 Z" fill="#5a4a3a" />
            <line x1="100" y1="50" x2="100" y2="76" stroke="#3a2f25" strokeWidth="3" />
          </g>
        ))}
      </Svg>
    ),
  },
  {
    id: "air-filter",
    name: "Air filter",
    system: "Air & Fuel",
    fact: "Cleans the air before it goes into the engine, so dust doesn't scratch up the insides.",
    art: (
      <Svg>
        <rect x="30" y="50" width="140" height="100" rx="10" fill="#2f3540" />
        <rect x="42" y="60" width="116" height="80" fill="#f0e6c8" />
        {range(46, 154, 7).map((x) => <line key={x} x1={x} x2={x} y1="60" y2="140" stroke="#cdbd92" strokeWidth="2.5" />)}
      </Svg>
    ),
  },
  {
    id: "water-pump",
    name: "Water pump",
    system: "Cooling",
    fact: "Pushes the cooling liquid (coolant) around the engine so it doesn't overheat.",
    art: (
      <Svg>
        <rect x="135" y="128" width="55" height="18" rx="8" fill="#a9afb5" />
        {angles(3, -Math.PI / 2).map((a, i) => {
          const p = polar(100, 100, 62, a);
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="12" fill="#a9afb5" />
              <circle cx={p.x} cy={p.y} r="4" fill="#2b2f36" />
            </g>
          );
        })}
        <circle cx="100" cy="100" r="56" fill="#a9afb5" />
        <circle cx="100" cy="100" r="34" fill="#3a3f47" />
        {[30, 25, 20].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#5a616b" strokeWidth="2" />)}
        <circle cx="100" cy="100" r="11" fill="#9aa0a6" />
        {angles(4, Math.PI / 4).map((a, i) => {
          const p = polar(100, 100, 6, a);
          return <circle key={i} cx={p.x} cy={p.y} r="1.8" fill="#3a3f47" />;
        })}
      </Svg>
    ),
  },
  {
    id: "thermostat",
    name: "Thermostat",
    system: "Cooling",
    fact: "A valve that stays shut until the engine warms up, then opens so coolant can flow to the radiator.",
    art: (
      <Svg>
        <path d="M65 85 L82 168 L118 168 L135 85" stroke="#c9a227" strokeWidth="5" fill="none" />
        <rect x="92" y="96" width="16" height="56" rx="3" fill="#b8bcc2" />
        <polyline
          points={range(96, 160, 8).map((y, i) => `${i % 2 ? 125 : 75},${y}`).join(" ")}
          stroke="#d0d3d8" strokeWidth="4" fill="none" strokeLinejoin="round"
        />
        <ellipse cx="100" cy="84" rx="62" ry="16" fill="#c9a227" />
        <ellipse cx="100" cy="80" rx="28" ry="7" fill="#9aa0a6" />
      </Svg>
    ),
  },
  {
    id: "fuel-injector",
    name: "Fuel injector",
    system: "Air & Fuel",
    fact: "Sprays a fine mist of fuel into the engine, the exact amount the car's computer asks for.",
    art: (
      <Svg>
        <rect x="114" y="27" width="22" height="14" rx="2" fill="#1c1f24" />
        <rect x="84" y="18" width="32" height="32" rx="4" fill="#1c1f24" />
        <rect x="80" y="50" width="40" height="9" rx="4" fill="#2e7d32" />
        <rect x="82" y="59" width="36" height="70" rx="6" fill="#b8bcc2" />
        <rect x="90" y="129" width="20" height="33" fill="#9aa0a6" />
        <rect x="86" y="140" width="28" height="8" rx="3" fill="#6d4c41" />
        <rect x="96" y="162" width="8" height="8" fill="#7d838a" />
        {[-16, 0, 16].map((dx) => (
          <line key={dx} x1="100" y1="172" x2={100 + dx} y2="196" stroke="#a0e4ff" strokeWidth="2" strokeDasharray="3 3" />
        ))}
      </Svg>
    ),
  },
  {
    id: "starter-motor",
    name: "Starter motor",
    system: "Electrical",
    fact: "A small but strong motor that spins the engine to get it running when you turn the key or press start.",
    art: (
      <Svg>
        <rect x="140" y="104" width="26" height="42" fill="#a9afb5" />
        <rect x="166" y="112" width="20" height="26" fill="#9aa0a6" />
        {[170, 176, 182].map((x) => <line key={x} x1={x} x2={x} y1="112" y2="138" stroke="#6b7075" strokeWidth="2" />)}
        <rect x="28" y="96" width="114" height="60" rx="10" fill="#3a3f47" />
        <rect x="48" y="56" width="84" height="38" rx="12" fill="#b8bcc2" />
        <circle cx="66" cy="54" r="6" fill="#c9a227" />
        <circle cx="100" cy="54" r="6" fill="#c9a227" />
      </Svg>
    ),
  },
  {
    id: "serpentine-belt",
    name: "Serpentine belt",
    system: "Engine",
    fact: "One long rubber belt the engine spins. It drives other parts like the alternator and the AC.",
    art: (
      <Svg>
        {[[60, 60, 26], [150, 55, 22], [140, 145, 34], [60, 150, 20], [104, 104, 11]].map(([cx, cy, r]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={r} fill="#b8bcc2" />
            <circle cx={cx} cy={cy} r={r * 0.35} fill="#6b7075" />
          </g>
        ))}
        <path
          d="M34 60 L60 34 L150 33 L172 55 L174 145 L140 179 L60 170 L40 150 Z"
          stroke="#16181c" strokeWidth="8" fill="none" strokeLinejoin="round"
        />
      </Svg>
    ),
  },
  {
    id: "timing-chain",
    name: "Timing chain",
    system: "Engine",
    fact: "Links the crankshaft to the camshaft so the engine's valves open in perfect sync with the pistons.",
    art: (
      <Svg>
        {[[100, 55, 36], [100, 155, 20]].map(([cx, cy, r]) => (
          <g key={cy}>
            <circle cx={cx} cy={cy} r={r} fill="#7d838a" />
            <circle cx={cx} cy={cy} r={r - 2} fill="none" stroke="#a9afb5" strokeWidth="5" strokeDasharray="4 3" />
            <circle cx={cx} cy={cy} r={r * 0.3} fill="#2b2f36" />
          </g>
        ))}
        <path d="M64 55 A36 36 0 0 1 136 55 L120 155 A20 20 0 0 1 80 155 Z" stroke="#d0d3d8" strokeWidth="6" fill="none" strokeDasharray="5 2" />
      </Svg>
    ),
  },
  {
    id: "oxygen-sensor",
    name: "Oxygen sensor",
    system: "Exhaust",
    fact: "Sits in the exhaust and checks how well the fuel burned, so the engine can fine-tune its fuel mix.",
    art: (
      <Svg>
        <path d="M18 60 C50 60 50 100 80 100" stroke="#16181c" strokeWidth="6" fill="none" />
        <rect x="4" y="48" width="18" height="24" rx="3" fill="#3d4450" />
        <rect x="80" y="88" width="40" height="24" fill="#b8bcc2" />
        <rect x="120" y="80" width="26" height="40" fill="#9aa0a6" />
        <line x1="133" x2="133" y1="80" y2="120" stroke="#7d838a" strokeWidth="2" />
        <rect x="146" y="88" width="22" height="24" fill="#a9afb5" />
        {[150, 156, 162].map((x) => <line key={x} x1={x} x2={x + 4} y1="88" y2="112" stroke="#7d838a" strokeWidth="2" />)}
        <rect x="168" y="91" width="22" height="18" rx="4" fill="#c3c7cc" />
        {[173, 181].map((x) => <rect key={x} x={x} y="95" width="4" height="10" fill="#555" />)}
      </Svg>
    ),
  },
  {
    id: "muffler",
    name: "Muffler",
    system: "Exhaust",
    fact: "Quiets the loud bangs of the engine's exhaust before the gas leaves the tailpipe.",
    art: (
      <Svg>
        <rect x="4" y="93" width="40" height="14" fill="#7d838a" />
        <rect x="156" y="93" width="40" height="14" fill="#7d838a" />
        <rect x="186" y="90" width="10" height="20" rx="2" fill="#c3c7cc" />
        <rect x="36" y="64" width="128" height="72" rx="32" fill="#9aa0a6" />
        <line x1="60" x2="60" y1="66" y2="134" stroke="#7d838a" strokeWidth="3" />
        <line x1="140" x2="140" y1="66" y2="134" stroke="#7d838a" strokeWidth="3" />
        <path d="M60 80 L140 80" stroke="#b8bcc2" strokeWidth="4" strokeLinecap="round" />
      </Svg>
    ),
  },
  {
    id: "shock-absorber",
    name: "Shock absorber",
    system: "Suspension",
    fact: "Calms the bouncing after you hit a bump, so the car doesn't keep bobbing up and down.",
    art: (
      <Svg>
        <circle cx="100" cy="24" r="12" fill="none" stroke="#9aa0a6" strokeWidth="6" />
        <rect x="96" y="36" width="8" height="40" fill="#d0d3d8" />
        <rect x="84" y="56" width="32" height="30" rx="3" fill="#3a3f47" />
        <rect x="80" y="86" width="40" height="84" rx="4" fill="#f2c230" />
        <circle cx="100" cy="180" r="12" fill="none" stroke="#9aa0a6" strokeWidth="6" />
      </Svg>
    ),
  },
  {
    id: "coil-spring",
    name: "Coil spring",
    system: "Suspension",
    fact: "Holds up the car's weight and squishes over bumps for a smoother ride.",
    art: (
      <Svg>
        {range(40, 160, 20).map((y) => (
          <ellipse key={y} cx="100" cy={y} rx="46" ry="9" fill="none" stroke="#c8102e" strokeWidth="8" transform={`rotate(-8 100 ${y})`} />
        ))}
      </Svg>
    ),
  },
  {
    id: "dipstick",
    name: "Oil dipstick",
    system: "Lubrication",
    fact: "Pull it out to check your engine oil. The oil on the tip should land between the two marks.",
    art: (
      <Svg>
        <line x1="44" y1="44" x2="172" y2="172" stroke="#b8bcc2" strokeWidth="4" />
        <line x1="150" y1="150" x2="172" y2="172" stroke="#b8862f" strokeWidth="7" strokeLinecap="round" />
        {[148, 164].map((p) => <line key={p} x1={p - 6} y1={p + 6} x2={p + 6} y2={p - 6} stroke="#e6e6e6" strokeWidth="2" />)}
        <circle cx="34" cy="34" r="17" fill="none" stroke="#f2c230" strokeWidth="9" />
      </Svg>
    ),
  },
  {
    id: "fuse",
    name: "Fuse",
    system: "Electrical",
    fact: "Protects the wiring: if too much electricity flows, the thin metal inside melts and cuts the power.",
    art: (
      <Svg>
        <rect x="68" y="112" width="20" height="58" rx="2" fill="#c3c7cc" />
        <rect x="112" y="112" width="20" height="58" rx="2" fill="#c3c7cc" />
        <rect x="55" y="36" width="90" height="84" rx="8" fill="#f2c230" opacity=".9" />
        <path d="M78 112 L78 82 L122 82 L122 112" stroke="#c3c7cc" strokeWidth="5" fill="none" />
        <text x="100" y="66" fontSize="20" fontWeight="700" fill="#5a4500" textAnchor="middle">20</text>
      </Svg>
    ),
  },
  {
    id: "headlight-bulb",
    name: "Headlight bulb",
    system: "Exterior",
    fact: "Lights up the road at night. Many newer cars use LEDs instead of bulbs like this one.",
    art: (
      <Svg>
        <circle cx="100" cy="66" r="52" fill="#f2c230" opacity=".12" />
        <ellipse cx="100" cy="66" rx="28" ry="40" fill="#ffffff" opacity=".22" stroke="#d0d3d8" strokeWidth="3" />
        <path d="M100 104 L100 82 Q92 76 100 70 Q108 64 100 58 Q92 52 100 46" stroke="#f2c230" strokeWidth="3" fill="none" />
        <rect x="78" y="104" width="44" height="30" fill="#b8bcc2" />
        <rect x="62" y="134" width="76" height="10" rx="2" fill="#9aa0a6" />
        <rect x="82" y="144" width="36" height="36" rx="3" fill="#16181c" />
      </Svg>
    ),
  },
  {
    id: "clutch-disc",
    name: "Clutch disc",
    system: "Drivetrain",
    fact: "In a manual car, it connects and disconnects the engine from the wheels when you press the clutch pedal.",
    art: (
      <Svg>
        <circle cx="100" cy="100" r="78" fill="#5a4a3a" />
        {angles(16).map((a, i) => {
          const p = polar(100, 100, 65, a);
          return <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#2e251c" />;
        })}
        <circle cx="100" cy="100" r="52" fill="#9aa0a6" />
        {angles(6).map((a, i) => {
          const p = polar(100, 100, 34, a);
          return <circle key={i} cx={p.x} cy={p.y} r="8" fill="#d0d3d8" stroke="#6b7075" strokeWidth="2" />;
        })}
        <circle cx="100" cy="100" r="18" fill="#7d838a" />
        <circle cx="100" cy="100" r="9" fill="#2b2f36" />
      </Svg>
    ),
  },
  {
    id: "flywheel",
    name: "Flywheel",
    system: "Drivetrain",
    fact: "A heavy disc on the back of the engine. The starter grabs its gear teeth to spin the engine to life.",
    art: (
      <Svg>
        <circle cx="100" cy="100" r="84" fill="#7d838a" />
        <circle cx="100" cy="100" r="81" fill="none" stroke="#b8bcc2" strokeWidth="6" strokeDasharray="4 3" />
        <circle cx="100" cy="100" r="62" fill="#c3c7cc" />
        <circle cx="100" cy="100" r="30" fill="#8d939a" />
        {angles(6).map((a, i) => {
          const p = polar(100, 100, 20, a);
          return <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#2b2f36" />;
        })}
        <circle cx="100" cy="100" r="8" fill="#2b2f36" />
      </Svg>
    ),
  },
  {
    id: "engine-valve",
    name: "Engine valve",
    system: "Engine",
    fact: "A tiny door in the engine. Intake valves let air in, and exhaust valves let the burnt gas out.",
    art: (
      <Svg>
        <rect x="96" y="20" width="8" height="125" fill="#c3c7cc" />
        {[30, 37].map((y) => <line key={y} x1="96" x2="104" y1={y} y2={y} stroke="#7d838a" strokeWidth="2" />)}
        <path d="M58 176 L142 176 L142 168 Q104 160 104 140 L96 140 Q96 160 58 168 Z" fill="#b8bcc2" />
      </Svg>
    ),
  },
  {
    id: "wiper-blade",
    name: "Wiper blade",
    system: "Exterior",
    fact: "The rubber strip that sweeps rain off your windshield. Replace it when it starts leaving streaks.",
    art: (
      <Svg>
        <rect x="0" y="0" width="200" height="200" fill="#a0e4ff" opacity=".12" />
        {[[40, 130], [70, 160], [150, 50], [170, 80], [120, 30]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3" ry="4.5" fill="#a0e4ff" opacity=".6" />
        ))}
        <line x1="110" y1="190" x2="105" y2="98" stroke="#16181c" strokeWidth="8" strokeLinecap="round" />
        <polyline points="30,60 70,70 105,92 145,118 180,140" stroke="#3a3f47" strokeWidth="6" fill="none" strokeLinejoin="round" />
        <line x1="30" y1="68" x2="180" y2="148" stroke="#16181c" strokeWidth="5" strokeLinecap="round" />
      </Svg>
    ),
  },
  {
    id: "cv-axle",
    name: "CV axle",
    system: "Drivetrain",
    fact: "Carries power from the gearbox to a wheel. Its bendy joints let the wheel steer and bounce while still spinning.",
    art: (
      <Svg>
        <rect x="50" y="96" width="100" height="8" fill="#b8bcc2" />
        {[0, 1].map((side) => (
          <g key={side} transform={side ? "translate(200 0) scale(-1 1)" : undefined}>
            <rect x="0" y="94" width="10" height="12" fill="#9aa0a6" />
            <rect x="8" y="76" width="18" height="48" rx="6" fill="#9aa0a6" />
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse key={i} cx={30 + i * 6} cy="100" rx="4" ry={24 - i * 4} fill="#16181c" stroke="#3a3f47" strokeWidth="1.5" />
            ))}
          </g>
        ))}
      </Svg>
    ),
  },
  {
    id: "turbocharger",
    name: "Turbocharger",
    system: "Air & Fuel",
    fact: "Uses the engine's exhaust to spin a fan that crams extra air into the engine, making more power.",
    art: (
      <Svg>
        <rect x="54" y="28" width="26" height="40" fill="#b8bcc2" />
        <rect x="150" y="135" width="34" height="22" rx="3" fill="#6e5440" />
        <circle cx="140" cy="108" r="40" fill="#7a5c43" />
        <rect x="104" y="90" width="22" height="36" fill="#6b7075" />
        <circle cx="72" cy="102" r="50" fill="#b8bcc2" />
        <circle cx="72" cy="102" r="26" fill="#2b2f36" />
        {angles(8).map((a, i) => {
          const p = polar(72, 102, 22, a);
          const q = polar(72, 102, 22, a + 0.5);
          return <path key={i} d={`M72 102 L${p.x} ${p.y} L${q.x} ${q.y} Z`} fill="#d0d3d8" opacity=".85" />;
        })}
        <circle cx="72" cy="102" r="5" fill="#9aa0a6" />
      </Svg>
    ),
  },
  {
    id: "oil-pan",
    name: "Oil pan",
    system: "Lubrication",
    fact: "The tray under the engine that holds the oil. Old oil drains out through the plug at the bottom.",
    art: (
      <Svg>
        <path d="M30 66 L170 66 L164 120 L122 120 L116 160 L62 160 L56 120 L36 120 Z" fill="#7d838a" />
        <rect x="20" y="56" width="160" height="12" rx="2" fill="#9aa0a6" />
        {range(32, 168, 17).map((x) => <circle key={x} cx={x} cy="62" r="2.5" fill="#2b2f36" />)}
        <line x1="66" x2="112" y1="134" y2="134" stroke="#6b7075" strokeWidth="3" />
        <polygon points={hexPoints(89, 166, 8)} fill="#c3c7cc" />
      </Svg>
    ),
  },
  {
    id: "lug-nuts",
    name: "Lug nuts",
    system: "Wheels & Tires",
    fact: "They hold the wheel onto the car. You loosen these to change a flat tire.",
    art: (
      <Svg>
        <circle cx="100" cy="100" r="88" fill="#9aa0a6" />
        <circle cx="100" cy="100" r="24" fill="#7d838a" />
        {angles(5, -Math.PI / 2).map((a, i) => {
          const p = polar(100, 100, 52, a);
          return (
            <g key={i}>
              <polygon points={hexPoints(p.x, p.y, 15)} fill="#d0d3d8" stroke="#6b7075" strokeWidth="2" />
              <circle cx={p.x} cy={p.y} r="5" fill="#8d939a" />
            </g>
          );
        })}
      </Svg>
    ),
  },
];
