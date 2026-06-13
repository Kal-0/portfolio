// Hooks shared across components

const { useState, useEffect, useRef, useCallback, useMemo } = React;

// Reveal on scroll
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Persistent state
function usePersistedState(key, initial) {
  const [v, setV] = useState(() => {
    try {
      const r = localStorage.getItem(key);
      return r !== null ? JSON.parse(r) : initial;
    } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  }, [key, v]);
  return [v, setV];
}

// Typewriter for one line
function useTypewriter(text, speed = 30, delay = 0, enabled = true) {
  const [out, setOut] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let i = 0;
    let timeout;
    const start = setTimeout(() => {
      const tick = () => {
        if (i <= text.length) {
          setOut(text.slice(0, i));
          i++;
          timeout = setTimeout(tick, speed + Math.random() * 30);
        } else {
          setDone(true);
        }
      };
      tick();
    }, delay);
    return () => { clearTimeout(start); clearTimeout(timeout); };
  }, [text, speed, delay, enabled]);
  return [out, done];
}

window.useState = useState;
window.useEffect = useEffect;
window.useRef = useRef;
window.useCallback = useCallback;
window.useMemo = useMemo;

window.useReveal = useReveal;
window.usePersistedState = usePersistedState;
window.useTypewriter = useTypewriter;

