import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

interface CurvePreset {
  name: string;
  p: [number, number, number, number];
  duration: number;
}

const PRESETS: CurvePreset[] = [
  { name: 'Apple Ease', p: [0.25, 0.1, 0.25, 1], duration: 550 },
  { name: 'Snappy Out', p: [0.22, 1, 0.36, 1], duration: 480 },
  { name: 'Spring Overshoot', p: [0.34, 1.4, 0.64, 1], duration: 620 },
  { name: 'Linear Precision', p: [0.4, 0, 0.2, 1], duration: 420 },
];

export function WaveformApp() {
  const [x1, setX1] = useState(0.22);
  const [y1, setY1] = useState(1.0);
  const [x2, setX2] = useState(0.36);
  const [y2, setY2] = useState(1.0);
  const [duration, setDuration] = useState(520);
  const [toggled, setToggled] = useState(false);
  const [copiedMode, setCopiedMode] = useState<'css' | 'swift' | null>(null);

  const bezier = `cubic-bezier(${x1.toFixed(2)}, ${y1.toFixed(2)}, ${x2.toFixed(2)}, ${y2.toFixed(2)})`;
  const cssCode = `transition: transform ${duration}ms ${bezier};`;
  const swiftCode = `.animation(.timingCurve(${x1.toFixed(2)}, ${y1.toFixed(2)}, ${x2.toFixed(2)}, ${y2.toFixed(2)}, duration: ${(duration / 1000).toFixed(2)}), value: isActive)`;

  const applyPreset = (preset: CurvePreset) => {
    setX1(preset.p[0]);
    setY1(preset.p[1]);
    setX2(preset.p[2]);
    setY2(preset.p[3]);
    setDuration(preset.duration);
    setToggled((prev) => !prev);
  };

  const copyText = async (mode: 'css' | 'swift', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(null), 1600);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  // Convert normalized coordinates [0..1] into SVG box (20..180)
  const sx = (v: number) => 20 + v * 160;
  const sy = (v: number) => 160 - v * 120;

  return (
    <div className="app-shell">
      <div className="app-header-row">
        <div>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem' }}>Waveform</h3>
          <p
            style={{
              margin: 0,
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
            }}
          >
            Interactive motion curve utility for web and SwiftUI interfaces.
            Tune easing curves, preview live motion, and copy production code.
          </p>
        </div>
        <div className="app-badge-row">
          <span className="badge">Web</span>
          <span className="badge">macOS</span>
          <span className="badge">CSS and SwiftUI</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => applyPreset(preset)}
          >
            {preset.name}
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ alignItems: 'stretch' }}>
        <div
          style={{
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)',
            background: 'rgba(9, 13, 20, 0.65)',
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <svg
            viewBox="0 0 200 185"
            style={{ width: '100%', maxHeight: 200 }}
            role="img"
            aria-label={`Cubic bezier curve preview ${bezier}`}
          >
            <rect
              x="20"
              y="40"
              width="160"
              height="120"
              fill="rgba(255,255,255,0.02)"
              stroke="rgba(255,255,255,0.1)"
              rx="6"
            />
            <line
              x1={sx(0)}
              y1={sy(0)}
              x2={sx(x1)}
              y2={sy(y1)}
              stroke="rgba(34, 211, 238, 0.55)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1={sx(1)}
              y1={sy(1)}
              x2={sx(x2)}
              y2={sy(y2)}
              stroke="rgba(251, 113, 133, 0.55)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <path
              d={`M ${sx(0)} ${sy(0)} C ${sx(x1)} ${sy(y1)}, ${sx(x2)} ${sy(y2)}, ${sx(1)} ${sy(1)}`}
              fill="none"
              stroke="url(#wf-curve-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="wf-curve-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="50%" stopColor="#818CF8" />
                <stop offset="100%" stopColor="#FB7185" />
              </linearGradient>
            </defs>
            <circle cx={sx(x1)} cy={sy(y1)} r="5" fill="#22D3EE" />
            <circle cx={sx(x2)} cy={sy(y2)} r="5" fill="#FB7185" />
          </svg>

          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Live motion preview
              </span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setToggled((prev) => !prev)}
              >
                <Play size={14} />
                Run Preview
              </button>
            </div>
            <div
              style={{
                height: 44,
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                padding: 6,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  background: 'var(--gradient-brand)',
                  transform: toggled
                    ? 'translateX(calc(100% * 5.2))'
                    : 'translateX(0)',
                  transition: `transform ${duration}ms ${bezier}`,
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            justifyContent: 'space-between',
          }}
        >
          <div className="grid-2" style={{ gap: 12 }}>
            <label>
              <span className="field-label">X1 ({x1.toFixed(2)})</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={x1}
                onChange={(e) => setX1(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              <span className="field-label">Y1 ({y1.toFixed(2)})</span>
              <input
                type="range"
                min="-0.3"
                max="1.5"
                step="0.02"
                value={y1}
                onChange={(e) => setY1(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              <span className="field-label">X2 ({x2.toFixed(2)})</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={x2}
                onChange={(e) => setX2(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              <span className="field-label">Y2 ({y2.toFixed(2)})</span>
              <input
                type="range"
                min="-0.3"
                max="1.5"
                step="0.02"
                value={y2}
                onChange={(e) => setY2(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
          </div>

          <label>
            <span className="field-label">Duration ({duration} ms)</span>
            <input
              type="range"
              min="150"
              max="1200"
              step="20"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </label>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'rgba(9, 13, 20, 0.75)',
                fontSize: '0.8rem',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <span style={{ overflowX: 'auto' }}>{cssCode}</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => copyText('css', cssCode)}
              >
                {copiedMode === 'css' ? <Check size={14} /> : <Copy size={14} />}
                CSS
              </button>
            </div>
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'rgba(9, 13, 20, 0.75)',
                fontSize: '0.8rem',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <span style={{ overflowX: 'auto' }}>{swiftCode}</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => copyText('swift', swiftCode)}
              >
                {copiedMode === 'swift' ? (
                  <Check size={14} />
                ) : (
                  <Copy size={14} />
                )}
                SwiftUI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
