import { SalesData } from '../types/sales.types';

interface DataTableProps {
  data: SalesData[];
}

const DataTable = ({ data }: DataTableProps) => {
  return (
    <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead style={{ backgroundColor: '#f2f2f2' }}>
        <tr>
          <th>Bulan</th>
          <th>Penjualan</th>
          <th>Profit</th>
          <th>Kategori</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            <td>{row.month}</td>
            <td>{row.sales}</td>
            <td>{row.profit}</td>
            <td>{row.category}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;