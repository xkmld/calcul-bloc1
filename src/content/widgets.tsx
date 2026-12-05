import { useState } from 'react';
import { Plot } from '../core/Plot';
import { Tex } from '../core/Tex';
import { useT } from '../i18n/lang';

const fmt = (v: number, d = 4) => {
  if (!isFinite(v)) return Number.isNaN(v) ? '∄' : v > 0 ? '+∞' : '−∞';
  if (Math.abs(v) >= 1e6 || (Math.abs(v) < 1e-4 && v !== 0)) return v.toExponential(2).replace('-', '−');
  return (+v.toFixed(d)).toString().replace('-', '−');
};

/**
 * Bolzano + bisección: partimos de [a, b] con g(a)·g(b) < 0 y vamos partiendo por la mitad
 * quedándonos con la mitad donde hay cambio de signo.
 */
export function BolzanoWidget({ g, intervals, gTex, xr, yr }: {
  g: (x: number) => number; intervals: [number, number][]; gTex: string; xr: [number, number]; yr: [number, number];
}) {
  const { lang } = useT();
  const es = lang === 'es';
  const [which, setWhich] = useState(0);
  const [hist, setHist] = useState<[number, number][]>([intervals[0]]);
  const [lo, hi] = hist[hist.length - 1];
  const reset = (k: number) => { setWhich(k); setHist([intervals[k]]); };
  const bisect = () => {
    const m = (lo + hi) / 2;
    const gm = g(m);
    if (gm === 0) { setHist([...hist, [m, m]]); return; }
    setHist([...hist, Math.sign(g(lo)) !== Math.sign(gm) ? [lo, m] : [m, hi]]);
  };
  return (
    <div className="widget">
      <div className="row gap wrap center">
        <Tex tex={gTex} />
        {intervals.length > 1 && intervals.map((iv, k) => (
          <button key={k} className={'key' + (k === which ? ' on' : '')} onClick={() => reset(k)}>[{fmt(iv[0], 3)}, {fmt(iv[1], 3)}]</button>
        ))}
      </div>
      <Plot xr={xr} yr={yr} fns={[{ f: g, label: 'y = g(x)' }]} shadeX={[{ a: lo, b: hi }]}
        points={[{ x: lo, y: g(lo), color: g(lo) < 0 ? 'var(--c2)' : 'var(--c3)' }, { x: hi, y: g(hi), color: g(hi) < 0 ? 'var(--c2)' : 'var(--c3)' }]} />
      <div className="row gap wrap center">
        <button className="btn primary" onClick={bisect} disabled={hi - lo < 1e-9}>{es ? 'Partir por la mitad' : 'Parteix per la meitat'} ½</button>
        <button className="btn ghost" onClick={() => reset(which)}>⟲</button>
        <span className="small">
          {es ? 'La raíz está en' : 'L’arrel és a'} <b>[{fmt(lo, 6)}, {fmt(hi, 6)}]</b> · {es ? 'longitud' : 'longitud'} {fmt(hi - lo, 6)}
        </span>
      </div>
      <div className="signtable-wrap">
        <table className="signtable small">
          <thead><tr><th>#</th><th>a</th><th>b</th><th>g(a)</th><th>g(b)</th></tr></thead>
          <tbody>
            {hist.slice(-6).map(([p, q], i) => (
              <tr key={i}><td>{hist.length - Math.min(6, hist.length) + i}</td><td>{fmt(p, 6)}</td><td>{fmt(q, 6)}</td>
                <td className={g(p) < 0 ? 'sg-neg' : 'sg-pos'}>{fmt(g(p))}</td><td className={g(q) < 0 ? 'sg-neg' : 'sg-pos'}>{fmt(g(q))}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">
        {es
          ? 'Cada vez nos quedamos con la mitad donde g cambia de signo: el intervalo que contiene la raíz se hace la mitad de pequeño (método de la bisección).'
          : 'Cada vegada ens quedem amb la meitat on g canvia de signe: l’interval que conté l’arrel es fa la meitat de petit (mètode de la bisecció).'}
      </p>
    </div>
  );
}

/** Tabla de valores acercándonos a x = a por la izquierda y por la derecha */
export function ApproachTable({ f, a, fTex, hs = [0.1, 0.01, 0.001, 0.0001] }: { f: (x: number) => number; a: number; fTex: string; hs?: number[] }) {
  const { lang } = useT();
  const ev = (x: number) => { try { return f(x); } catch { return NaN; } };
  return (
    <div className="widget">
      <div className="small muted">{lang === 'es' ? 'Valores de' : 'Valors de'} <Tex tex={fTex} /> {lang === 'es' ? 'cerca de' : 'a prop de'} <Tex tex={`x = ${fmt(a)}`} />:</div>
      <div className="signtable-wrap">
        <table className="signtable">
          <thead><tr><th><Tex tex="x" /></th>{hs.map((h) => <th key={h}>{fmt(a - h, 6)}</th>)}<th className="pt">→</th>{[...hs].reverse().map((h) => <th key={h}>{fmt(a + h, 6)}</th>)}</tr></thead>
          <tbody><tr><th><Tex tex="f(x)" /></th>{hs.map((h) => <td key={h}>{fmt(ev(a - h))}</td>)}<td className="pt">?</td>{[...hs].reverse().map((h) => <td key={h}>{fmt(ev(a + h))}</td>)}</tr></tbody>
        </table>
      </div>
    </div>
  );
}

/** Ej. 10: la función con parámetro a, con slider */
export function Ex10Widget() {
  const { lang } = useT();
  const [a, setA] = useState(2);
  const f = (x: number) => (x * x - (1 - a) * x - a) / (x * x - a * a);
  const res = a < 1 ? '−∞' : a === 1 ? '1' : '+∞';
  return (
    <div className="widget">
      <div className="row gap wrap center">
        <Tex tex="a =" />
        <input type="range" min={-3} max={4} step={0.25} value={a} onChange={(e) => setA(+e.target.value)} className="slider" />
        <b>{a.toFixed(2)}</b>
        <span className="small">→ <Tex tex={`\\lim_{x \\to a^+} f(x) =`} /> <b>{res}</b></span>
      </div>
      <Plot xr={[-5, 6]} yr={[-8, 8]} fns={[{ f, label: 'y = (x² − (1−a)x − a)/(x² − a²)' }]} vlines={[{ x: a, label: 'x = a', color: 'var(--c2)' }]} points={a === 1 ? [{ x: 1, y: 1, open: true }] : []} />
      <p className="small muted">{lang === 'es' ? 'Mueve a y mira qué pasa justo a la derecha de la recta x = a.' : 'Mou a i mira què passa just a la dreta de la recta x = a.'}</p>
    </div>
  );
}
