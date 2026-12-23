import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { regulars } from '../content';
import { gsap, reduced } from '../lib/smooth';
import Media from './Media';

// Portrait carousel: native scroll-snap, mouse drag, arrows and keys; the centred card leads.
export default function Regulars() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);
  const people = regulars.people;

  useLayoutEffect(() => {
    gsap.set(cursor.current, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
    const ctx = gsap.context(() => {
      gsap.fromTo('.rg__big', { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } });
      gsap.fromTo('.rg__card', { x: 200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '.rg__track', start: 'top 85%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  // Scale cards by distance from centre and track which one is active.
  useEffect(() => {
    const el = track.current!;
    let raf = 0;
    const update = () => {
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0, bestD = Infinity;
      [...el.children].forEach((child, i) => {
        const card = child as HTMLElement;
        const r = card.getBoundingClientRect();
        const d = (r.left + r.width / 2 - mid) / r.width;
        const a = Math.min(Math.abs(d), 1.6);
        card.style.setProperty('--k', a.toFixed(3));
        card.style.setProperty('--d', Math.max(-1.6, Math.min(1.6, d)).toFixed(3));
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
      });
      setIdx(best);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const goTo = (i: number) => {
    const el = track.current!;
    const n = Math.max(0, Math.min(people.length - 1, i));
    el.children[n].scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
  };

  // Mouse drag (touch already scrolls natively).
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = track.current!;
    const startX = e.clientX, start = el.scrollLeft;
    let moved = false;
    el.classList.add('is-drag');
    const move = (ev: globalThis.PointerEvent) => { const dx = ev.clientX - startX; if (Math.abs(dx) > 3) moved = true; el.scrollLeft = start - dx; };
    const up = (ev: globalThis.PointerEvent) => {
      el.classList.remove('is-drag');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      const dx = ev.clientX - startX;
      if (moved) goTo(idx + (dx < -40 ? 1 : dx > 40 ? -1 : 0));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(idx + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(idx - 1); }
  };

  // Floating high-contrast "← DRAG →" pill centered by default, follows pointer inside the stage.
  const follow = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);
  const getFollow = () => {
    if (!follow.current) {
      follow.current = {
        x: gsap.quickTo(cursor.current, 'x', { duration: 0.45, ease: 'expo.out' }),
        y: gsap.quickTo(cursor.current, 'y', { duration: 0.45, ease: 'expo.out' }),
      };
    }
    return follow.current;
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = stage.current!.getBoundingClientRect();
    const f = getFollow();
    f.x(e.clientX - r.left - r.width / 2);
    f.y(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => {
    const f = getFollow();
    f.x(0);
    f.y(0);
  };

  const p = people[idx];

  return (
    <section className="rg band" id="regulars" ref={root}>
      <div className="rg__head">
        <h2 className="rg__title">
          <span className="rg__mask"><span className="rg__big">{regulars.title}</span></span>
          <span className="scribble">{regulars.scribble}</span>
        </h2>
        <p className="rg__intro">{regulars.intro}</p>
      </div>

      <div className="rg__stage" ref={stage} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="rg__track" ref={track} tabIndex={0} onKeyDown={onKey} onPointerDown={onDown} aria-label="Regular swimmers, use arrow keys to browse">
          {people.map((m, i) => (
            <figure className="rg__card" key={m.name} onClick={() => goTo(i)} aria-current={i === idx}>
              <Media media={m.media} />
            </figure>
          ))}
        </div>
        <span className="regulars__drag" ref={cursor} aria-hidden="true">
          <span className="drag-arrow">←</span>
          <span>DRAG</span>
          <span className="drag-arrow">→</span>
        </span>
      </div>

      <div className="rg__foot">
        <div className="rg__who" key={p.name}>
          <span className="rg__name">{p.name}</span>
          <q className="rg__quote">{p.quote}</q>
        </div>
        <div className="rg__ctrl">
          <button className="rg__arrow" onClick={() => goTo(idx - 1)} aria-label="Previous swimmer" disabled={idx === 0}>
            <svg viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19" /></svg>
          </button>
          <button className="rg__arrow" onClick={() => goTo(idx + 1)} aria-label="Next swimmer" disabled={idx === people.length - 1}>
            <svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
