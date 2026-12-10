import { useEffect, useRef, useState } from 'react';

/** Animates 0 → target once the element scrolls into view. Returns [ref, value]. */
export default function useCountUp(target, duration = 1400) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    let started = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / duration, 1);
          setValue(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return [ref, value];
}


/** Types each string of `list` out, holds, erases, then moves to the next. */
export function useTyping(list, { type = 55, erase = 28, hold = 1500 } = {}) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(list[0]);
      return undefined;
    }
    let i = 0;
    let j = 0;
    let mode = 'type';
    let t;
    const tick = () => {
      const word = list[i];
      if (mode === 'type') {
        j += 1;
        setText(word.slice(0, j));
        if (j === word.length) {
          mode = 'hold';
          t = setTimeout(tick, hold);
          return;
        }
        t = setTimeout(tick, type);
      } else if (mode === 'hold') {
        mode = 'erase';
        t = setTimeout(tick, erase);
      } else {
        j -= 1;
        setText(word.slice(0, j));
        if (j === 0) {
          mode = 'type';
          i = (i + 1) % list.length;
        }
        t = setTimeout(tick, erase);
      }
    };
    tick();
    return () => clearTimeout(t);
  }, [list, type, erase, hold]);

  return text;
}