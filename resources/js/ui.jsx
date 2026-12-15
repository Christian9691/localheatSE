import { Link, usePage } from '@inertiajs/react';

// PAGASA heat index bands
export const risk = (t) =>
  t >= 52 ? { name: 'Extreme danger', color: '#c9a2e8', tip: 'Heat stroke is imminent. Stay indoors.' }
  : t >= 42 ? { name: 'Danger', color: '#f59a8b', tip: 'Avoid outdoor work and activities at midday.' }
  : t >= 33 ? { name: 'Extreme caution', color: '#ffc078', tip: 'Limit long outdoor activity. Drink water often.' }
  : t >= 27 ? { name: 'Caution', color: '#ffe38a', tip: 'Fatigue is possible. Take breaks and hydrate.' }
  : { name: 'Normal', color: '#cfe8df', tip: 'No heat precautions needed.' };

export function Layout({ title, note, admin, children }) {
  const { url } = usePage();
  const nav = admin
    ? [['/admin/data', 'Dataset'], ['/admin/model', 'Model'], ['/', 'Log out']]
    : [['/forecast', '7 days'], ['/outlook', 'Monthly'], ['/trends', 'Trends'], ['/export', 'Export'], ['/', 'Log in']];
  return (
    <div className="min-h-screen">
      <header className="bg-lake text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <b className="font-display text-lg">Cabuyao Heat Forecast{admin && ' Admin'}</b>
          <nav className="flex flex-wrap gap-1">
            {nav.map(([href, label]) => (
              <Link key={label} href={href} className={`rounded-full px-4 py-1.5 text-sm font-medium ${href !== '/' && url.startsWith(href) ? 'bg-white text-lake' : 'hover:bg-white/10'}`}>{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-5 px-5 py-8">
        <div>
          <h1 className="text-3xl font-extrabold">{title}</h1>
          {note && <p className="mt-1 text-slate-600">{note}</p>}
        </div>
        {children}
        <p className="text-sm text-slate-500">Sample data for layout only. City-level estimate, not an official PAGASA warning.</p>
      </main>
    </div>
  );
}

export const Card = ({ title, children }) => (
  <section className="rounded-2xl bg-white p-5">
    {title && <h2 className="mb-4 text-lg font-semibold">{title}</h2>}
    {children}
  </section>
);

export const Btn = ({ ghost, ...p }) => (
  <button type="button" {...p} className={`rounded-xl border-2 border-lake px-5 py-2.5 font-semibold ${ghost ? 'text-lake hover:bg-mist' : 'bg-lake text-white hover:opacity-90'}`} />
);

export const Table = ({ head, rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead><tr className="text-slate-500">{head.map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-slate-100">{r.map((c, j) => <td key={j} className="py-3 pr-4">{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

export const Badge = ({ t }) => <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: risk(t).color }}>{risk(t).name}</span>;

export const Bars = ({ data, unit = '°', heat }) => (
  <div className="flex h-56 items-end gap-2">
    {data.map(([label, v]) => (
      <div key={label} className="flex h-full flex-1 flex-col items-center justify-end gap-1 text-xs">
        <b>{v}{unit}</b>
        <div className="w-full rounded-t-lg" style={{ height: `${(v / Math.max(...data.map((d) => d[1]))) * 80}%`, background: heat ? risk(v).color : '#0f3d4c' }} />
        <span className="text-slate-500">{label}</span>
      </div>
    ))}
  </div>
);