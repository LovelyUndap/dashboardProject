import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import { SalesData } from '../types/sales.types';

interface PieChartProps {
  data: SalesData[];
}

interface CategoryData {
  name: string;
  value: number;
}

const PieChartComp = ({ data }: PieChartProps) => {
  const categoryData: CategoryData[] = [
    { 
      name: 'Elektronik', 
      value: data.filter(d => d.category === 'Elektronik').reduce((a,b) => a + b.sales, 0) 
    },
    { 
      name: 'Fashion', 
      value: data.filter(d => d.category === 'Fashion').reduce((a,b) => a + b.sales, 0) 
    }
  ];
  
  const COLORS: string[] = ['#0088FE', '#00C49F'];

  return (
    <PieChart width={400} height={300}>
      <Pie 
        data={categoryData} 
        dataKey="value" 
        cx="50%" 
        cy="50%" 
        outerRadius={80} 
        label
      >
        {categoryData.map((_entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  );
};

export default PieChartComp;