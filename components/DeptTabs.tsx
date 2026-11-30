'use client';
import { useEffect, useState, type ReactNode } from 'react';

type Tab = { key: string; name: string; count: number };

export function DeptTabs({ tabs, panels, label }: { tabs: Tab[]; panels: ReactNode[]; label: string }) {
  const [cur, setCur] = useState(tabs[0].key);
  useEffect(() => {
    const h = window.location.hash.replace('#', '');
    if (tabs.some((t) => t.key === h)) setCur(h);
  }, [tabs]);
  const pick = (k: string) => { setCur(k); try { history.replaceState(null, '', `#${k}`); } catch {} };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].key;
    pick(n); document.getElementById(`tab-${n}`)?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {tabs.map((t, i) => {
          const on = cur === t.key;
          return (
            <button key={t.key} id={`tab-${t.key}`} role="tab" type="button" aria-selected={on} aria-controls={`panel-${t.key}`} tabIndex={on ? 0 : -1}
              onClick={() => pick(t.key)} onKeyDown={(e) => onKey(e, i)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${on ? 'bg-primary text-on-primary' : 'bg-surface-high text-on-surface hover:bg-surface-highest'}`}>
              {t.name}
              <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold ${on ? 'bg-on-primary/15' : 'bg-background/60 text-on-variant'}`}>{t.count}</span>
            </button>
          );
        })}
      </div>
      {tabs.map((t, i) => (
        <div key={t.key} id={`panel-${t.key}`} role="tabpanel" aria-labelledby={`tab-${t.key}`} hidden={cur !== t.key} className="mt-8">{panels[i]}</div>
      ))}
    </div>
  );
}
