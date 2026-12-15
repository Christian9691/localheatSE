import { Link, router } from '@inertiajs/react';
import { Btn } from '../ui';

const fade = 'radial-gradient(circle closest-side, #000 80%, transparent 100%)';

export default function Login() {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="flex flex-col gap-4 bg-lake p-10 text-white">
        <div className="relative flex flex-1 items-center justify-center pt-12">
          <div className="absolute h-72 w-72 rounded-full bg-orange-500/40 blur-3xl" />
          <img
            src="/images/sun.webp"
            alt=""
            className="relative max-h-[65vh] w-full max-w-2xl object-contain"
            style={{ WebkitMaskImage: fade, maskImage: fade, filter: 'brightness(1.3) saturate(1.3)' }}
          />
        </div>
        <h1 className="text-4xl font-extrabold md:text-6xl">How hot will Cabuyao feel this week?</h1>
        <p className="max-w-md text-white/80">Heat index forecasts built on the city’s own historical weather.</p>
        <div className="flex h-3 overflow-hidden rounded-full">
          {['#ffe38a', '#ffc078', '#f59a8b', '#c9a2e8'].map((c) => <i key={c} className="flex-1" style={{ background: c }} />)}
        </div>
      </div>
      <form className="m-auto w-full max-w-sm space-y-4 p-8" onSubmit={(e) => { e.preventDefault(); router.visit('/export'); }}>
        <h2 className="text-3xl font-extrabold">Log in</h2>
        <p className="text-slate-600">For planners (CDRRMO / CPDO) and system admins.</p>
        {[['Email', 'email', 'name@example.com'], ['Password', 'password', 'Enter password']].map(([l, t, ph]) => (
          <label key={l} className="block text-sm font-medium">{l}
            <input type={t} placeholder={ph} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3" />
          </label>
        ))}
        <div className="grid"><Btn type="submit">Log in</Btn></div>
        <Link href="/forecast" className="block text-center font-semibold text-lake underline">View forecast without logging in</Link>
        <Link href="/admin/data" className="block text-center text-sm text-slate-500">Preview admin screens</Link>
      </form>
    </div>
  );
}