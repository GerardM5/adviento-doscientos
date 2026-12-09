import { useEffect, useMemo, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { ArrowDown, ArrowRight, Check, LockKeyhole, Sparkles, X } from 'lucide-react';
import { adventDays, getStorageKey, getUnlockedDay, type AdventDay } from './calendar';

function readOpenedDays(year: number): number[] {
  try {
    const saved = localStorage.getItem(getStorageKey(year));
    return saved ? JSON.parse(saved) as number[] : [];
  } catch {
    return [];
  }
}

function AdventCard({ day, opened, unlockedDay, isToday, onOpen }: { day: AdventDay; opened: boolean; unlockedDay: number; isToday: boolean; onOpen: () => void }) {
  const isLocked = day.day > unlockedDay;
  return (
    <button
      className={`advent-card card-${day.color} ${isLocked ? 'is-locked' : ''} ${opened ? 'is-opened' : ''}`}
      type="button"
      onClick={onOpen}
      disabled={isLocked}
      aria-label={isLocked ? `Día ${day.day}, bloqueado hasta el ${day.day} de diciembre` : opened ? `${day.weekday} ${day.day}: volver a ver ${day.title}` : `Abrir ${day.weekday} ${day.day}: ${day.title}`}
    >
      <span className="card-topline"><span>DICIEMBRE</span><span>{opened ? <Check size={15} aria-hidden="true" /> : isLocked ? <LockKeyhole size={15} aria-hidden="true" /> : '· · ·'}</span></span>
      <span className="card-symbol" aria-hidden="true">{opened && !isToday ? day.symbol : '?'}</span>
      <span className="card-number">{String(day.day).padStart(2, '0')}</span>
      <span className="card-caption">{isLocked ? 'Próximamente' : opened ? 'Abierto' : 'Descubrir'}</span>
    </button>
  );
}

function SurpriseDialog({ day, onClose }: { day: AdventDay; onClose: () => void }) {
  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Popup className={`surprise-dialog card-${day.color}`}>
          <Dialog.Close className="dialog-close" aria-label="Cerrar"><X size={20} /></Dialog.Close>
          <span className="dialog-eyebrow"><Sparkles size={14} aria-hidden="true" /> {day.weekday.toUpperCase()} {String(day.day).padStart(2, '0')} · TU PLAN DE HOY</span>
          <span className="dialog-symbol" aria-hidden="true">{day.symbol}</span>
          <Dialog.Title className="surprise-title">{day.title}</Dialog.Title>
          <p className="dialog-message">{day.message}</p>
          <Dialog.Close className="dialog-done">Me lo guardo <Check size={16} aria-hidden="true" /></Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const year = now.getFullYear();
  const unlockedDay = getUnlockedDay(now);
  const [openedDays, setOpenedDays] = useState<number[]>(() => readOpenedDays(year));
  const [activeDay, setActiveDay] = useState<AdventDay | null>(null);
  const openedCount = useMemo(() => openedDays.filter((day) => day <= unlockedDay).length, [openedDays]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => setOpenedDays(readOpenedDays(year)), [year]);

  function openDay(day: AdventDay) {
    if (day.day > unlockedDay) return;
    setActiveDay(day);
    if (!openedDays.includes(day.day)) {
      const next = [...openedDays, day.day];
      setOpenedDays(next);
      try { localStorage.setItem(getStorageKey(year), JSON.stringify(next)); } catch { /* The calendar remains usable if storage is unavailable. */ }
    }
  }

  const nextDay = unlockedDay < 24 ? unlockedDay + 1 : null;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Doscientos, inicio">
          <img src="https://hnzyllbksqvamqfubhri.supabase.co/storage/v1/object/public/brand-assets/logo/3f8bbbcd-c9da-47df-ad20-f801d397610a/logo.png" alt="Doscientos" />
        </a>
        <span className="topbar-note"><span className="status-dot" /> UN DETALLE CADA DÍA</span>
        <span className="topbar-year">DICIEMBRE {year}</span>
      </header>

      <section className="hero" id="inicio" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> CALENDARIO DE ADVIENTO <span className="eyebrow-line" /></p>
          <h1 id="page-title">Un diciembre<br /><em>para disfrutar.</em></h1>
          <p className="hero-description">24 días, 24 pequeñas sorpresas.<br />Abre una ventana cada día y déjate llevar.</p>
          <a className="scroll-link" href="#calendario">Descubre el calendario <ArrowDown size={15} aria-hidden="true" /></a>
        </div>

        <div className="hero-art" aria-label="Ilustración decorativa de un árbol de Navidad" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <span className="art-sparkle sparkle-one">✳</span><span className="art-sparkle sparkle-two">✦</span><span className="art-sparkle sparkle-three">·</span>
          <span className="art-star">✦</span>
          <div className="tree tree-back" /><div className="tree tree-mid" /><div className="tree tree-front" />
          <div className="tree-trunk" />
          <span className="tree-bauble bauble-one" /><span className="tree-bauble bauble-two" /><span className="tree-bauble bauble-three" /><span className="tree-bauble bauble-four" />
          <div className="art-base"><span>24</span><span>DÍAS DE MAGIA</span></div>
        </div>
        <div className="hero-side-note">HECHO PARA COMPARTIR <span>✳</span></div>
      </section>

      <section className="calendar-section" id="calendario" aria-labelledby="calendar-title">
        <div className="calendar-heading">
          <div><p className="section-kicker">EL CALENDARIO</p><h2 id="calendar-title">Tu cuenta atrás empieza aquí.</h2></div>
          <div className="progress-wrap" aria-label={`${openedCount} de 24 sorpresas abiertas`}>
            <div className="progress-copy"><span><strong>{String(openedCount).padStart(2, '0')}</strong> / 24 abiertas</span><span>{unlockedDay === 0 ? 'Pronto empieza' : `Día ${String(unlockedDay).padStart(2, '0')}`}</span></div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${(openedCount / 24) * 100}%` }} /></div>
          </div>
        </div>

        {nextDay && (
          <div className="next-up"><span className="next-icon"><LockKeyhole size={16} aria-hidden="true" /></span><span><strong>La próxima sorpresa</strong><small>La ventana {String(nextDay).padStart(2, '0')} se abre el {nextDay} de diciembre</small></span><span className="next-date">{String(nextDay).padStart(2, '0')}<small>DIC</small></span></div>
        )}

        <div className="calendar-grid" role="group" aria-label="Días del calendario de adviento">
          {adventDays.map((day) => <AdventCard key={day.day} day={day} opened={openedDays.includes(day.day)} unlockedDay={unlockedDay} isToday={now.getMonth() === 11 && now.getDate() === day.day} onOpen={() => openDay(day)} />)}
        </div>
        <p className="calendar-hint"><LockKeyhole size={13} aria-hidden="true" /> Las ventanas se desbloquean día a día <span>·</span> Vuelve mañana para descubrir la siguiente</p>
      </section>

      <footer className="footer"><a className="footer-brand" href="#inicio"><img src="https://hnzyllbksqvamqfubhri.supabase.co/storage/v1/object/public/brand-assets/logo/3f8bbbcd-c9da-47df-ad20-f801d397610a/logo.png" alt="Doscientos" /></a><span>Un detalle pequeño puede hacer un día grande.</span><a className="back-top" href="#inicio">VOLVER ARRIBA <ArrowRight size={13} aria-hidden="true" /></a></footer>
      {activeDay && <SurpriseDialog day={activeDay} onClose={() => setActiveDay(null)} />}
    </main>
  );
}
