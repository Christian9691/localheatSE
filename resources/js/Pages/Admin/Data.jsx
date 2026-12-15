import { Layout, Card, Table, Btn } from '../../ui';

export default function Data() {
  return (
    <Layout admin title="Update dataset">
      <Card title="Data pipeline">
        <Table head={['Step', 'Source', 'Status']} rows={[['Fetch climate data', 'Satellite / reanalysis', 'Done'], ['Preprocess data', 'Temperature, humidity, rainfall', 'Done'], ['Validate with station data (optional)', 'PAGASA / local', 'Not available']]} />
        <div className="mt-4 flex flex-wrap gap-3"><Btn>Update dataset</Btn><Btn ghost>Upload station data</Btn></div>
      </Card>
    </Layout>
  );
}