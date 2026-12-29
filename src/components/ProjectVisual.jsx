/**
 * Tasteful abstract procedural SVG visuals tailored to each project's real architecture.
 * Avoids fabricated screenshots while elevating visual storytelling.
 */
export default function ProjectVisual({ type }) {
  if (type === 'ml-regression') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-slate-950/90 dark:bg-[#0B0D1F]">
        <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="mlLine" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
            <linearGradient id="mlFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Subtle grid */}
          {[40, 80, 120, 160].map((y) => (
            <line key={y} x1="28" y1={y} x2="392" y2={y} stroke="#94A3B8" strokeOpacity="0.1" strokeDasharray="3 5" />
          ))}
          {/* Ensemble mini bars */}
          {[
            { x: 42, h: 42 },
            { x: 64, h: 66 },
            { x: 86, h: 88 },
            { x: 108, h: 112 },
          ].map((bar, i) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={162 - bar.h}
              width="14"
              height={bar.h}
              rx="3"
              fill={i === 3 ? '#22D3EE' : '#8B5CF6'}
              fillOpacity={i === 3 ? 0.65 : 0.25 + i * 0.1}
            />
          ))}
          {/* Regression curve area */}
          <path d="M135 150 C 185 138, 225 104, 275 82 C 325 60, 355 46, 392 34 L 392 162 L 135 162 Z" fill="url(#mlFill)" />
          <path d="M135 150 C 185 138, 225 104, 275 82 C 325 60, 355 46, 392 34" stroke="url(#mlLine)" strokeWidth="2.5" fill="none" />
          {/* Scatter nodes */}
          {[
            [155, 140], [182, 134], [208, 118], [238, 92], [268, 90], [298, 69], [332, 62], [362, 42], [386, 36],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill={idx % 2 === 0 ? '#22D3EE' : '#8B5CF6'} />
          ))}
          {/* Readout labels */}
          <rect x="24" y="18" width="136" height="24" rx="6" fill="#101329" stroke="#8B5CF6" strokeOpacity="0.4" />
          <text x="34" y="34" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            FEATURES: 88 (+9 ENG)
          </text>
          <rect x="258" y="140" width="138" height="24" rx="6" fill="#101329" stroke="#22D3EE" strokeOpacity="0.4" />
          <text x="268" y="156" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            CV RMSE: 25,108.61
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'evidence-vault') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-slate-950/90 dark:bg-[#0B0D1F]">
        <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="vaultGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          {/* Connection web */}
          {[
            [92, 100, 210, 56],
            [92, 100, 210, 144],
            [210, 56, 326, 100],
            [210, 144, 326, 100],
            [92, 100, 210, 100],
            [210, 100, 326, 100],
          ].map(([x1, y1, x2, y2], idx) => (
            <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#vaultGrad)" strokeOpacity="0.38" strokeWidth="1.5" />
          ))}
          {/* Central Vault Hexagon */}
          <polygon
            points="210,56 248,78 248,122 210,144 172,122 172,78"
            fill="#101329"
            stroke="url(#vaultGrad)"
            strokeWidth="2"
          />
          <polygon
            points="210,72 234,86 234,114 210,128 186,114 186,86"
            fill="#22D3EE"
            fillOpacity="0.1"
            stroke="#22D3EE"
            strokeOpacity="0.5"
            strokeDasharray="3 3"
          />
          <circle cx="210" cy="100" r="8" fill="#22D3EE" fillOpacity="0.85" />
          {/* Left OCR Document */}
          <rect x="44" y="66" width="58" height="68" rx="8" fill="#101329" stroke="#8B5CF6" strokeOpacity="0.5" />
          <line x1="54" y1="82" x2="92" y2="82" stroke="#8B5CF6" strokeWidth="2" strokeOpacity="0.7" />
          <line x1="54" y1="94" x2="88" y2="94" stroke="#94A3B8" strokeWidth="2" strokeOpacity="0.45" />
          <line x1="54" y1="106" x2="92" y2="106" stroke="#22D3EE" strokeWidth="2" strokeOpacity="0.8" />
          <line x1="54" y1="118" x2="80" y2="118" stroke="#94A3B8" strokeWidth="2" strokeOpacity="0.45" />
          {/* Right Blockchain Custody Blocks */}
          {[56, 94, 132].map((y, idx) => (
            <rect
              key={y}
              x="312"
              y={y - 14}
              width="64"
              height="26"
              rx="6"
              fill="#101329"
              stroke={idx === 1 ? '#22D3EE' : '#8B5CF6'}
              strokeOpacity="0.55"
            />
          ))}
          <text x="322" y="59" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="8">
            HASH #01
          </text>
          <text x="322" y="97" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="8">
            PGVECTOR
          </text>
          <text x="322" y="135" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="8">
            CUSTODY
          </text>
          <text x="165" y="176" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            OCR · RBAC · GEMINI AI
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'infra-map') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-slate-950/90 dark:bg-[#0B0D1F]">
        <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
          {/* Abstract radial map mesh */}
          {[36, 68, 102].map((r) => (
            <circle key={r} cx="132" cy="100" r={r} stroke="#4F46E5" strokeOpacity="0.22" fill="none" strokeDasharray="3 5" />
          ))}
          {[
            [132, 100, 96, 62],
            [132, 100, 174, 68],
            [132, 100, 166, 134],
            [132, 100, 88, 138],
            [96, 62, 174, 68],
            [174, 68, 166, 134],
          ].map(([x1, y1, x2, y2], idx) => (
            <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#22D3EE" strokeOpacity="0.32" strokeWidth="1.2" />
          ))}
          {[
            [132, 100, 7, '#22D3EE'],
            [96, 62, 4.5, '#8B5CF6'],
            [174, 68, 5, '#4F46E5'],
            [166, 134, 4.5, '#8B5CF6'],
            [88, 138, 4, '#22D3EE'],
          ].map(([cx, cy, r, fill], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} fillOpacity="0.9" />
          ))}
          {/* 11-stage escalation pipeline */}
          <rect x="232" y="34" width="164" height="132" rx="10" fill="#101329" stroke="#4F46E5" strokeOpacity="0.4" />
          <text x="248" y="56" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            ESCALATION WORKFLOW
          </text>
          <g transform="translate(248, 72)">
            {Array.from({ length: 11 }).map((_, idx) => (
              <rect
                key={idx}
                x={idx * 12}
                y={0}
                width="8"
                height="24"
                rx="2"
                fill={idx < 7 ? '#22D3EE' : '#8B5CF6'}
                fillOpacity={0.28 + (idx % 4) * 0.16}
              />
            ))}
          </g>
          <text x="248" y="122" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="11">
            16 ROLES · 11 STAGES
          </text>
          <text x="248" y="144" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
            TAMIL NADU ASSET GRID
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'multilingual-nlp') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-slate-950/90 dark:bg-[#0B0D1F]">
        <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="nlpGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          {[
            [210, 100, 92, 56],
            [210, 100, 328, 56],
            [210, 100, 86, 146],
            [210, 100, 334, 146],
          ].map(([x1, y1, x2, y2], idx) => (
            <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#nlpGlow)" strokeOpacity="0.4" strokeDasharray="4 4" />
          ))}
          <circle cx="210" cy="100" r="38" fill="#101329" stroke="url(#nlpGlow)" strokeWidth="2" />
          <circle cx="210" cy="100" r="52" stroke="#22D3EE" strokeOpacity="0.18" fill="none" />
          <text x="196" y="104" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
            NLP
          </text>
          {[
            { x: 64, y: 40, label: 'EN', c: '#22D3EE' },
            { x: 302, y: 40, label: 'தமிழ்', c: '#8B5CF6' },
            { x: 56, y: 130, label: 'हिं', c: '#8B5CF6' },
            { x: 304, y: 130, label: 'ES', c: '#22D3EE' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x} y={node.y} width="58" height="30" rx="15" fill="#101329" stroke={node.c} strokeOpacity="0.6" />
              <text
                x={node.x + 29}
                y={node.y + 19}
                textAnchor="middle"
                fill="#F8FAFC"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                {node.label}
              </text>
            </g>
          ))}
          <text x="150" y="180" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
            MULTILINGUAL CONVERSATION FLOW
          </text>
        </svg>
      </div>
    );
  }

  // orbital-universe
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-slate-950/90 dark:bg-[#0B0D1F]">
      <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="sunCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
        </defs>
        {[
          [56, 42], [356, 38], [388, 148], [44, 152], [116, 174], [302, 168],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 1.8 : 1.2} fill="#CBD5E1" fillOpacity="0.6" />
        ))}
        <ellipse cx="210" cy="100" rx="158" ry="62" transform="rotate(-10 210 100)" stroke="#8B5CF6" strokeOpacity="0.32" fill="none" />
        <ellipse cx="210" cy="100" rx="116" ry="44" transform="rotate(8 210 100)" stroke="#22D3EE" strokeOpacity="0.36" fill="none" />
        <ellipse cx="210" cy="100" rx="72" ry="28" transform="rotate(-6 210 100)" stroke="#4F46E5" strokeOpacity="0.45" fill="none" />
        <circle cx="210" cy="100" r="36" fill="url(#sunCore)" />
        <circle cx="210" cy="100" r="14" fill="#F8FAFC" fillOpacity="0.92" />
        <circle cx="102" cy="84" r="6" fill="#22D3EE" />
        <circle cx="322" cy="112" r="8" fill="#8B5CF6" />
        <circle cx="268" cy="70" r="4.5" fill="#6366F1" />
        <text x="150" y="182" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
          THREE.JS · ORBITAL NAVIGATION
        </text>
      </svg>
    </div>
  );
}
