import { Layout, Card, Table, Btn } from '../../ui';

export default function Model() {
  const v = '[value]';
  return (
    <Layout admin title="Train and evaluate model">
      <div className="flex gap-3"><Btn>Train forecast model</Btn><Btn ghost>Save model</Btn></div>
      <Card title="Test results">
        <Table head={['Method', 'MAE', 'RMSE']} rows={[['Forecast model', v, v], ['Persistence baseline', v, v], ['Climatology baseline', v, v]]} />
        <p className="mt-3">Beats both baselines: [yes / no]</p>
      </Card>
    </Layout>
  );
}