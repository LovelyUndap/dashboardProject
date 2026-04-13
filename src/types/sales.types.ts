export interface SalesData {
  month: string;
  sales: number;
  profit: number;
  category: string;
}

export interface KPICardProps {
  title: string;
  value: number | string;
  icon: string;
}