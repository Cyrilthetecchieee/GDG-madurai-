import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { fifty } from '../content';
import { gsap, onAnchor } from '../lib/smooth';
import Media from './Media';

// Numbered directory of fifty names; a photo card trails the cursor and tilts with its speed.
export default function Fifty() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(-1);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ff__big', { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } });
      gsap.fromTo('.ff__item', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: { each: 0.012, grid: 'auto', from: 'start' }, scrollTrigger: { trigger: '.ff__grid', start: 'top 85%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = card.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'expo.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'expo.out' });
    const rTo = gsap.quickTo(el, 'rotation', { duration: 0.8, ease: 'expo.out' });
    let lastX = 0;
    const move = (e: PointerEvent) => {
      const r = root.current!.getBoundingClientRect();
      xTo(e.clientX - r.left); yTo(e.clientY - r.top);
      rTo(Math.max(-14, Math.min(14, (e.clientX - lastX) * 0.6)));
      lastX = e.clientX;
    };
    const node = root.current!;
    node.addEventListener('pointermove', move);
    return () => node.removeEventListener('pointermove', move);
  }, []);

  const activeSrc = hover >= 0 ? fifty.items[hover]?.media.src : null;
  const last = fifty.items.length - 1;

  return (
    <section className="ff band" id="fifty" ref={root}>
      <div className="ff__head">
        <h2 className="ff__title"><span className="ff__mask"><span className="ff__big">{fifty.title}</span></span></h2>
        <p className="ff__intro">{fifty.intro}</p>
      </div>

      <ol className="ff__grid" onPointerLeave={() => setHover(-1)}>
        {fifty.items.map((item, i) => (
          <li className={`ff__item${i === last ? ' is-you' : ''}`} key={item.name} onPointerEnter={() => setHover(i)}>
            {i === last ? (
              <a href="#contact" onClick={onAnchor}><span className="ff__n">{String(i + 1).padStart(2, '0')}</span>{item.name}</a>
            ) : (
              <span><span className="ff__n">{String(i + 1).padStart(2, '0')}</span>{item.name}</span>
            )}
          </li>
        ))}
      </ol>

      <div className={`ff__card${hover >= 0 && hover !== last ? ' is-on' : ''}`} ref={card} aria-hidden="true">
        {fifty.photos.map((ph) => (
          <Media key={ph.src} media={{ ...ph, alt: '' }} className={`ff__ph${ph.src === activeSrc ? ' is-shown' : ''}`} />
        ))}
      </div>
    </section>
  );
}
