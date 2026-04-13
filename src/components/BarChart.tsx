import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { SalesData } from '../types/sales.types';

interface BarChartProps {
  data: SalesData[];
}

const BarChartComp = ({ data }: BarChartProps) => {
  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="profit" fill="#82ca9d" />
    </BarChart>
  );
};

export default BarChartComp;