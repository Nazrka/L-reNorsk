import { bare, genderOf, type Word } from '../lib/content';
import { isFem } from '../lib/check';
import { update, useProgress } from '../lib/store';
import { Speak } from './Speak';

const G_LABEL = { en: 'en · муж.', ei: 'ei · жен.', et: 'et · ср.' };

export function GenderBadge({ no }: { no: string }) {
  const g = genderOf(no);
  if (g && isFem(no)) return <span className="g g-ei" title={`Можно «ei ${bare(no)}» и «en ${bare(no)}»`}>ei / en · жен.</span>;
  return g ? <span className={`g g-${g}`}>{G_LABEL[g]}</span> : null;
}

export function WordCard({ w }: { w: Word }) {
  const saved = useProgress().saved.includes(w.no);
  const toggle = () =>
    update(s => ({ ...s, saved: saved ? s.saved.filter(x => x !== w.no) : [...s.saved, w.no] }));
  return (
    <div className="card word">
      <div className="row">
        <div>
          <b className="no">{w.no}</b> <GenderBadge no={w.no} />
          {w.ph && <div className="ph">[{w.ph}]</div>}
        </div>
        <span className="row">
          <Speak text={w.no} />
          <button className={`ib heart ${saved ? 'on' : ''}`} aria-label="В избранное" onClick={toggle}>{saved ? '♥' : '♡'}</button>
        </span>
      </div>
      <div className="ru">{w.ru}</div>
      {w.ex && (
        <div className="ex">
          <div className="row">
            <span className="no">{w.ex}</span>
            <Speak text={w.ex} slow={false} />
          </div>
          <small className="dim">{w.exRu}</small>
        </div>
      )}
    </div>
  );
}
