import { Layout, Card, Table, Badge } from '../ui';

const rows = [['January 2027', 26, 76, 29], ['February 2027', 27, 72, 30], ['March 2027', 28, 70, 33]];

export default function Monthly() {
  return (
    <Layout title="1–3 month outlook">
      <Card title="Monthly averages">
        <Table head={['Month', 'Temperature', 'Humidity', 'Heat index', 'Risk level']} rows={rows.map(([m, t, h, hi]) => [m, `${t}°C`, `${h}%`, `${hi}°C`, <Badge t={hi} />])} />
      </Card>
      <Card title="Rainfall outlook"><p>Stretch goal. It will appear here if the rainfall model is included.</p></Card>
    </Layout>
  );
}