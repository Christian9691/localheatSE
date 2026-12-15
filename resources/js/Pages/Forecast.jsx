import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Layout, Card, Btn, Bars, Badge, risk } from '../ui';

const days = [['Wed 16', 35, 31, 74], ['Thu 17', 35, 31, 73], ['Fri 18', 34, 30, 75], ['Sat 19', 32, 29, 83], ['Sun 20', 32, 29, 80], ['Mon 21', 33, 30, 75], ['Tue 22', 35, 31, 77]];

export default function Forecast({ unavailable }) {
  const [i, setI] = useState(0);
  const [day, hi, temp, rh] = days[i];
  if (unavailable) return (
    <Layout title="Forecast">
      <Card title="Data unavailable">
        <p className="mb-4">The forecast can’t load because there is no recent data. Try again later, or view historical trends.</p>
        <div className="flex flex-wrap gap-3"><Btn onClick={() => router.visit('/forecast')}>Try again</Btn><Btn ghost onClick={() => router.visit('/trends')}>View historical trends</Btn></div>
      </Card>
    </Layout>
  );
  return (
    <Layout title="Heat index, next 7 days" note="Pick a day to see details.">
      <section className="rounded-3xl p-7" style={{ background: risk(hi).color }}>
        <p className="font-semibold">December {day.split(' ')[1]}, 2026</p>
        <p className="font-display text-7xl font-extrabold">{hi}°C</p>
        <p className="text-xl font-semibold">{risk(hi).name}</p>
        <p>{risk(hi).tip}</p>
        <p className="mt-3 text-sm">Temperature {temp}°C, humidity {rh}%</p>
      </section>
      <div className="grid grid-cols-4 gap-2 md:grid-cols-7">
        {days.map(([d, v], n) => (
          <button key={d} onClick={() => setI(n)} aria-pressed={n === i} className={`rounded-xl border-2 bg-white p-3 ${n === i ? 'border-lake' : 'border-transparent'}`}>
            <span className="block text-xs">{d}</span><b className="font-display text-2xl">{v}°</b>
            <i className="mt-1 block h-1.5 rounded-full" style={{ background: risk(v).color }} />
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <div className="md:col-span-2"><Card title="Daily trend"><Bars heat data={days.map((d) => [d[0], d[1]])} /></Card></div>
        <Card title="Risk levels">
          {[[30, '27–32°C'], [35, '33–41°C'], [45, '42–51°C'], [55, '52°C and up']].map(([t, r]) => (
            <div key={r} className="mb-3 flex items-center justify-between text-sm"><Badge t={t} />{r}</div>
          ))}
        </Card>
      </div>
      <Card><p className="text-sm">Rainfall outlook: not yet available. Model error: MAE [value], RMSE [value]. <Link className="underline" href="/forecast/unavailable">Preview error state</Link></p></Card>
    </Layout>
  );
}