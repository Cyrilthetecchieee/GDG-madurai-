import { useEffect, useRef, useState } from 'react';
import { site } from '../content';
import { scrollState, scrollToHash, reduced } from '../lib/smooth';

// Fixed left rail: live clock, water temperature, depth readout and a wave meter driven by scroll speed.
export default function Rail() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const depth = useRef<HTMLSpanElement>(null);
  const [time, setTime] = useState(() => clock());

  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext('2d')!;
    let raf = 0, w = 0, h = 0, energy = 0, phase = 0;
    const history: number[] = new Array(64).fill(0);

    const size = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);

    let last = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      // Hidden rail (mobile) costs nothing; when idle, 30 fps is plenty for the meter.
      if (!w) return;
      if (energy < 0.05 && Math.abs(scrollState.velocity) < 0.5 && now - last < 33) return;
      last = now;
      const v = Math.min(Math.abs(scrollState.velocity) / 40, 1);
      energy += (v - energy) * 0.12;
      phase += 0.05 + energy * 0.4;
      const idle = reduced ? 0.15 : 0.18 + Math.sin(phase * 0.7) * 0.06;
      history.unshift(Math.max(idle, energy) * (0.55 + Math.random() * 0.45));
      history.length = 64;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#4285f4';
      const step = h / history.length;
      const mid = w / 2;
      history.forEach((a, i) => {
        const len = Math.max(1, a * (w * 0.42));
        ctx.globalAlpha = 1 - i / history.length;
        ctx.fillRect(mid - len, i * step, len * 2, Math.max(1, step * 0.5));
      });
      ctx.globalAlpha = 1;

      if (depth.current) depth.current.textContent = `${(scrollState.progress * 2).toFixed(1)} m`;
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <aside className="rail" aria-label="Pool conditions">
      <div className="rail__top">
        <span className="rail__v">{time}</span>
        <span className="rail__v rail__v--strong">MADURAI {site.water.toFixed(0)}°C</span>
      </div>
      <span className="rail__v rail__depth" ref={depth}>0.0 m</span>
      <canvas className="rail__wave" ref={canvas} aria-hidden="true" />
      <button className="rail__buoy" onClick={() => scrollToHash('#top')} aria-label="Back to top">
        <Buoy />
      </button>
    </aside>
  );
}

function clock(): string {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
}

export function Buoy({ className = '' }: { className?: string }) {
  return (
    <svg className={`buoy ${className}`} viewBox="0 0 136 72" aria-hidden="true">
      <g stroke="#202124" strokeWidth="4.2" strokeLinejoin="round">
        <rect x="5.25" y="14.5" width="57" height="23" rx="11.5" fill="#EA4335" transform="rotate(-36 33.75 26)" />
        <rect x="5.25" y="34.5" width="57" height="23" rx="11.5" fill="#4285F4" transform="rotate(36 33.75 46)" />
        <rect x="73.75" y="34.5" width="57" height="23" rx="11.5" fill="#FBBC04" transform="rotate(-36 102.25 46)" />
        <rect x="73.75" y="14.5" width="57" height="23" rx="11.5" fill="#34A853" transform="rotate(36 102.25 26)" />
      </g>
    </svg>
  );
}
