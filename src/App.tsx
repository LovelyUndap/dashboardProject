import { useState, useEffect } from 'react';
import { salesData } from './data/salesData';
import { SalesData } from './types/sales.types';
import KPICard from './components/KPICard';
import LineChartComp from './components/LineChart';
import BarChartComp from './components/BarChart';
import PieChartComp from './components/PieChart';
import DataTable from './components/DataTable';
import './App.css';

function App() {
  const [data, setData] = useState<SalesData[]>([]);

  useEffect(() => {
    setData(salesData);
  }, []);

  // Hitung KPI
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
  const avgProfit = (data.reduce((sum, item) => sum + item.profit, 0) / data.length).toFixed(2);
  const maxSales = Math.max(...data.map(item => item.sales));

  return (
    <div className="dashboard">
      <h1>📊 Dashboard Penjualan</h1>

      {/* KPI Container */}
      <div className="kpi-container">
        <KPICard title="Total Penjualan" value={totalSales} icon="💰" />
        <KPICard title="Rata-rata Profit" value={avgProfit} icon="📈" />
        <KPICard title="Penjualan Tertinggi" value={maxSales} icon="🏆" />
      </div>

      {/* Charts Container */}
      <div className="charts-container">
        <div className="chart-card">
          <h3>Tren Penjualan (Line Chart)</h3>
          <LineChartComp data={data} />
        </div>
        <div className="chart-card">
          <h3>Perbandingan Profit (Bar Chart)</h3>
          <BarChartComp data={data} />
        </div>
        <div className="chart-card">
          <h3>Distribusi Kategori (Pie Chart)</h3>
          <PieChartComp data={data} />
        </div>
      </div>

      {/* Table Container */}
      <div className="table-container">
        <h3>Data Detail Penjualan</h3>
        <DataTable data={data} />
      </div>

      {/* Insight Container */}
      <div className="insight-container">
        <h3>📌 Insight Utama</h3>
        <p>Penjualan dan profit terus meningkat dari bulan Januari hingga Juni. 
           Kategori Fashion mendominasi penjualan di akhir semester.</p>
        
        <h3>📈 Tren yang Ditemukan</h3>
        <p>• Tren penjualan naik rata-rata 20-30 per bulan<br/>
           • Profit meningkat sebanding dengan kenaikan penjualan<br/>
           • Kategori Fashion memiliki pertumbuhan lebih tinggi di bulan Maret-Juni</p>
        
        <h3>✅ Rekomendasi</h3>
        <p>• Fokus stok pada kategori Fashion di bulan Maret-Juni<br/>
           • Tingkatkan promosi Elektronik di awal tahun untuk menaikkan penjualan<br/>
           • Evaluasi strategi marketing untuk mempertahankan tren positif</p>
      </div>
    </div>
  );
}

export default App;