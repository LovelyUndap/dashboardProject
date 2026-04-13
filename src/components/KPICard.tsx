import { KPICardProps } from '../types/sales.types';

const KPICard = ({ title, value, icon }: KPICardProps) => {
  return (
    <div className="kpi-card">
      <h4>{title}</h4>
      <p>{value}</p>
      <span style={{ fontSize: '24px' }}>{icon}</span>
    </div>
  );
};

export default KPICard;