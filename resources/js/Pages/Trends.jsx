import { useState } from 'react';
import { Layout, Card, Bars, Btn } from '../ui';

const M = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const sets = {
  'Heat index': ['°', [29, 30, 33, 37, 39, 37, 35, 34, 34, 34, 33, 31]],
  Temperature: ['°', [26, 27, 28, 30, 30, 29, 28, 28, 28, 28, 27, 26]],
  Humidity: ['%', [76, 72, 70, 68, 73, 79, 82, 84, 83, 82, 80, 79]],
  Rainfall: [' mm', [40, 25, 30, 45, 140, 250, 380, 390, 320, 230, 180, 120]],
};

export default function Trends() {
  const [key, setKey] = useState('Heat index');
  const [unit, values] = sets[key];
  return (
    <Layout title="Historical trends" note="Average by month.">
      <div className="flex flex-wrap gap-2">{Object.keys(sets).map((k) => <Btn key={k} ghost={k !== key} onClick={() => setKey(k)}>{k}</Btn>)}</div>
      <Card title={key}><div className="overflow-x-auto"><div className="min-w-[36rem]"><Bars unit={unit} heat={key === 'Heat index'} data={M.map((m, i) => [m, values[i]])} /></div></div></Card>
    </Layout>
  );
}