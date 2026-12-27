'use client';

import { useEffect, useRef, useState } from 'react';
import type { CalcText } from '@/content/calculator';
import { dailyCalories, parseNumber, type Result, type Sex } from '@/lib/calories';

// Everything happens in the browser: nothing is stored or sent.
export default function CalorieCalculator({ lang, c }: { lang: string; c: CalcText }) {
  const [imperial, setImperial] = useState(false);
  const [sex, setSex] = useState<Sex>('female');
  const [v, setV] = useState({ age: '', cm: '', kg: '', ft: '', inch: '', lb: '' });
  const [activity, setActivity] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const out = useRef<HTMLDivElement>(null);

  useEffect(() => { if (/^en-(US|LR)$/i.test(navigator.language) && lang === 'en') setImperial(true); }, [lang]);
  useEffect(() => { if (result) out.current?.scrollIntoView({ block: 'nearest' }); }, [result]);

  const clear = () => { setResult(null); setError(''); };
  const text = (k: keyof typeof v, label: string, unit: string) => (
    <span className="calc-num">
      <input id={`calc-${k}`} inputMode="decimal" autoComplete="off" maxLength={6} aria-label={`${label} (${unit})`}
        value={v[k]} onChange={(e) => { setV({ ...v, [k]: e.target.value }); clear(); }} />
      <span aria-hidden="true">{unit}</span>
    </span>
  );

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const age = parseNumber(v.age);
    const cm = imperial ? (parseNumber(v.ft) * 12 + (v.inch.trim() ? parseNumber(v.inch) : 0)) * 2.54 : parseNumber(v.cm);
    const kg = imperial ? parseNumber(v.lb) * 0.45359237 : parseNumber(v.kg);
    setResult(null);
    if (!(age >= 18 && age <= 100)) return setError(c.errAge);
    if (!(cm >= 120 && cm <= 230 && kg >= 30 && kg <= 300)) return setError(c.errNumbers);
    setError('');
    setResult(dailyCalories(sex, age, cm, kg, activity));
  }

  const n = (x: number) => new Intl.NumberFormat(lang).format(x);
  const card = (label: string, kcal: number, main = false) => (
    <div className={`calc-card${main ? ' calc-main' : ''}`}><span>{label}</span><b>{n(kcal)}</b><small>{c.perDay}</small></div>
  );

  return (
    <div className="calc">
      <form onSubmit={submit} noValidate>
        <div className="calc-tabs" role="group">
          {[c.metric, c.imperial].map((label, i) => (
            <button key={label} type="button" aria-pressed={imperial === !!i} onClick={() => { setImperial(!!i); clear(); }}>{label}</button>
          ))}
        </div>
        <fieldset>
          <legend>{c.sex}</legend>
          <div className="calc-tabs">
            {(['female', 'male'] as const).map((s) => (
              <button key={s} type="button" aria-pressed={sex === s} onClick={() => { setSex(s); clear(); }}>{c[s]}</button>
            ))}
          </div>
        </fieldset>
        <div className="calc-row">
          <div><label htmlFor="calc-age">{c.age}</label>
            <span className="calc-num"><input id="calc-age" inputMode="numeric" autoComplete="off" maxLength={3} value={v.age}
              onChange={(e) => { setV({ ...v, age: e.target.value }); clear(); }} /></span></div>
          <div><label htmlFor={imperial ? 'calc-ft' : 'calc-cm'}>{c.height}</label>
            {imperial ? <div className="calc-pair">{text('ft', c.height, 'ft')}{text('inch', c.height, 'in')}</div> : text('cm', c.height, 'cm')}</div>
          <div><label htmlFor={imperial ? 'calc-lb' : 'calc-kg'}>{c.weight}</label>
            {imperial ? text('lb', c.weight, 'lb') : text('kg', c.weight, 'kg')}</div>
        </div>
        <label htmlFor="calc-activity">{c.activity}</label>
        <select id="calc-activity" value={activity} onChange={(e) => { setActivity(Number(e.target.value)); clear(); }}>
          {c.levels.map((l, i) => <option key={l} value={i}>{l}</option>)}
        </select>
        <button className="btn btn-primary" type="submit">{c.submit}</button>
      </form>
      <div aria-live="polite" ref={out}>
        {error && <p className="calc-error">{error}</p>}
        {result && (
          <div className="calc-result">
            <h2>{c.result}</h2>
            <div className="calc-cards">
              {card(c.keep, result.keep, true)}
              {result.lose !== null && card(c.lose, result.lose)}
              {card(c.gain, result.gain)}
            </div>
            {result.note && <p>{c[result.note].replace('{n}', n(result.min))}</p>}
          </div>
        )}
      </div>
      <p className="calc-safety">{c.safety}</p>
    </div>
  );
}
