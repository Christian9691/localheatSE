import { Layout, Card, Table, Btn, Badge } from '../ui';

export default function Export() {
  return (
    <Layout title="Export report" note="Planner (CDRRMO / CPDO)">
      <Card title="Report preview: next 7 days">
        <Table head={['Date range', 'Highest heat index', 'Risk level']} rows={[['Dec 16–22, 2026', '35°C', <Badge t={35} />]]} />
        <div className="mt-4 flex gap-3"><Btn>Download PDF</Btn><Btn ghost>Download CSV</Btn></div>
      </Card>
    </Layout>
  );
}