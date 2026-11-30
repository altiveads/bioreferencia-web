'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';
import { I } from './Icon';

/* Pop-up de pago: QR (Bancolombia/Redeban) + acceso a PSE y tarjetas.
   Se abre desde cualquier enlace con data-pay-open o con la URL #pago. */
export function PayModal({ lang }: { lang: 'es' | 'en' }) {
  const es = lang === 'es';
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLElement | null>(null);

  const show = useCallback(() => { back.current = document.activeElement as HTMLElement; setOpen(true); }, []);
  const hide = useCallback(() => { setOpen(false); try { if (location.hash === '#pago') history.replaceState(null, '', location.pathname + location.search); } catch {} }, []);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('[data-pay-open]');
      if (a) { e.preventDefault(); show(); }
    };
    const hash = () => { if (location.hash === '#pago') show(); };
    document.addEventListener('click', click); window.addEventListener('hashchange', hash); hash();
    return () => { document.removeEventListener('click', click); window.removeEventListener('hashchange', hash); };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement; const prev = root.style.overflow; root.style.overflow = 'hidden';
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') hide(); };
    document.addEventListener('keydown', key);
    return () => { root.style.overflow = prev; document.removeEventListener('keydown', key); back.current?.focus?.(); };
  }, [open, hide]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={es ? 'Pagar' : 'Pay'}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={hide} aria-hidden />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-sm flex-col items-center gap-4 overflow-y-auto rounded-3xl border border-outline-variant bg-surface p-5 shadow-2xl">
        <button ref={closeRef} type="button" onClick={hide} aria-label={es ? 'Cerrar' : 'Close'} className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface-high text-on-surface hover:bg-surface-highest"><I.X size={18} aria-hidden /></button>
        <h2 className="mt-1 text-xl font-semibold">{es ? 'Pago con QR' : 'Pay with QR'}</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/pago-qr.webp" alt={es ? 'Código QR de pago de BioReferencia' : 'BioReferencia payment QR code'} width={897} height={1600} className="max-h-[56vh] w-auto rounded-2xl" />
        <p className="text-center text-sm text-on-variant">{es ? 'Escanea con la app de tu banco. Sin costo desde cualquier entidad habilitada.' : 'Scan with your bank app. No fee from any enabled bank.'}</p>
        <div className="flex w-full items-center gap-3 text-xs text-on-variant"><span className="h-px flex-1 bg-outline-variant" />{es ? 'o paga con' : 'or pay with'}<span className="h-px flex-1 bg-outline-variant" /></div>
        <a href={SITE.pay} target="_blank" rel="noopener" data-track="pay_click" data-place="pay_modal_pse" className="btn-ghost w-full justify-center">{es ? 'PSE y tarjetas' : 'PSE and cards'} <I.ArrowRight size={16} aria-hidden /></a>
      </div>
    </div>
  );
}
