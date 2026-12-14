import { useEffect, useState } from 'react';

export function useActiveSection(ids: readonly string[], offset = 160) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const update = () => {
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [ids, offset]);
  return active;
}
