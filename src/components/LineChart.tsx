import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { SalesData } from '../types/sales.types';

interface LineChartProps {
  data: SalesData[];
}

const LineChartComp = ({ data }: LineChartProps) => {
  return (
    <LineChart width={500} height={300} data={data}>
      <CartesianGrid stroke="#ccc" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="sales" stroke="#8884d8" />
    </LineChart>
  );
};

export default LineChartComp;