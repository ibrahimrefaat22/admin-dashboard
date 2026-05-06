// ============================================
// ANALYTICS PAGE
// ============================================

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Eye,
  ArrowUpRight,
  BarChart3,
} from 'lucide-react';
import Card, { StatCard } from '../../components/common/Card';
import AreaChartComponent from '../../components/charts/AreaChartComponent';
import BarChartComponent from '../../components/charts/BarChartComponent';
import PieChartComponent from '../../components/charts/PieChartComponent';
import Badge from '../../components/common/Badge';
import type { ChartDataPoint } from '../../types';
import { formatCurrency, formatNumber, formatPercentage } from '../../utils/formatters';

// ─── Mock Data ──────────────────────────────

const monthlySalesData: ChartDataPoint[] = [
  { name: 'Jan', sales: 42500, profit: 18200 },
  { name: 'Feb', sales: 48200, profit: 21300 },
  { name: 'Mar', sales: 39800, profit: 15900 },
  { name: 'Apr', sales: 55600, profit: 24800 },
  { name: 'May', sales: 62400, profit: 28100 },
  { name: 'Jun', sales: 58100, profit: 25600 },
  { name: 'Jul', sales: 71200, profit: 32400 },
  { name: 'Aug', sales: 67800, profit: 30100 },
  { name: 'Sep', sales: 75400, profit: 34200 },
  { name: 'Oct', sales: 82100, profit: 37800 },
  { name: 'Nov', sales: 89600, profit: 41200 },
  { name: 'Dec', sales: 96300, profit: 44500 },
];

const categoryRevenueData: ChartDataPoint[] = [
  { name: 'Smartphones', value: 128400 },
  { name: 'Laptops', value: 98700 },
  { name: 'Accessories', value: 67300 },
  { name: 'Tablets', value: 54200 },
  { name: 'Audio', value: 42800 },
  { name: 'Wearables', value: 35600 },
  { name: 'Gaming', value: 28900 },
  { name: 'Cameras', value: 18400 },
];

const trafficSourceData: ChartDataPoint[] = [
  { name: 'Organic Search', value: 38 },
  { name: 'Direct', value: 24 },
  { name: 'Social Media', value: 18 },
  { name: 'Email', value: 12 },
  { name: 'Referral', value: 8 },
];

const dailyVisitorsData: ChartDataPoint[] = [
  { name: 'Mon', visitors: 2400, conversions: 180 },
  { name: 'Tue', visitors: 3100, conversions: 240 },
  { name: 'Wed', visitors: 2800, conversions: 210 },
  { name: 'Thu', visitors: 3500, conversions: 290 },
  { name: 'Fri', visitors: 4200, conversions: 350 },
  { name: 'Sat', visitors: 3800, conversions: 300 },
  { name: 'Sun', visitors: 2100, conversions: 150 },
];

const topProductsData: Array<{
  name: string;
  sales: number;
  revenue: number;
  growth: number;
}> = [
  { name: 'iPhone 15 Pro Max', sales: 1247, revenue: 149640, growth: 24.5 },
  { name: 'MacBook Pro M3', sales: 892, revenue: 178400, growth: 18.2 },
  { name: 'Samsung Galaxy S24', sales: 756, revenue: 60480, growth: 12.8 },
  { name: 'AirPods Pro 2', sales: 2134, revenue: 53350, growth: 31.4 },
  { name: 'iPad Air M2', sales: 634, revenue: 44380, growth: -5.2 },
  { name: 'Sony WH-1000XM5', sales: 1089, revenue: 38115, growth: 9.7 },
];

const AnalyticsPage: React.FC = () => {
  // KPI calculations
  const kpis = useMemo(
    () => ({
      totalSales: monthlySalesData.reduce((sum, d) => sum + (d.sales as number), 0),
      totalProfit: monthlySalesData.reduce((sum, d) => sum + (d.profit as number), 0),
      avgOrderValue: 127.5,
      conversionRate: 3.42,
    }),
    []
  );

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">
            Deep insights into your store performance
          </p>
        </div>
        <div className="page-actions">
          <div
            style={{
              display: 'flex',
              gap: '2px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--border-radius-sm)',
              padding: '3px',
            }}
          >
            {['7D', '30D', '90D', '1Y'].map((period, idx) => (
              <button
                key={period}
                style={{
                  padding: '6px 14px',
                  fontSize: '12px',
                  fontWeight: 600,
                  borderRadius: 'var(--border-radius-xs)',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                  background: idx === 3 ? 'var(--bg-primary)' : 'transparent',
                  color:
                    idx === 3 ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  boxShadow: idx === 3 ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4" style={{ marginBottom: '28px' }}>
        <StatCard
          title="Total Sales"
          value={formatCurrency(kpis.totalSales)}
          change={15.3}
          icon={<DollarSign size={24} />}
          color="blue"
          delay={0}
        />
        <StatCard
          title="Net Profit"
          value={formatCurrency(kpis.totalProfit)}
          change={22.1}
          icon={<TrendingUp size={24} />}
          color="green"
          delay={1}
        />
        <StatCard
          title="Avg. Order Value"
          value={formatCurrency(kpis.avgOrderValue)}
          change={4.8}
          icon={<ShoppingBag size={24} />}
          color="purple"
          delay={2}
        />
        <StatCard
          title="Conversion Rate"
          value={`${kpis.conversionRate}%`}
          change={-1.2}
          icon={<Eye size={24} />}
          color="orange"
          delay={3}
        />
      </div>

      {/* Sales & Profit Chart */}
      <div
        className="grid"
        style={{ gridTemplateColumns: '2fr 1fr', marginBottom: '28px' }}
      >
        <Card delay={4}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px',
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '4px',
                }}
              >
                Sales & Profit Trend
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
                Monthly comparison for the current year
              </p>
            </div>
            <div style={{ display: 'flex', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '3px',
                    background: '#3b82f6',
                  }}
                />
                <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                  Sales
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '3px',
                    background: '#22c55e',
                  }}
                />
                <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                  Profit
                </span>
              </div>
            </div>
          </div>
          <AreaChartComponent
            data={monthlySalesData}
            dataKey="sales"
            secondaryDataKey="profit"
            color="#3b82f6"
            secondaryColor="#22c55e"
            height={340}
            isCurrency
          />
        </Card>

        {/* Traffic Sources */}
        <Card delay={5}>
          <h3
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '4px',
            }}
          >
            Traffic Sources
          </h3>
          <p
            style={{
              fontSize: '13px',
              color: 'var(--text-tertiary)',
              marginBottom: '8px',
            }}
          >
            Where your visitors come from
          </p>
          <PieChartComponent
            data={trafficSourceData}
            height={310}
            innerRadius={55}
            outerRadius={95}
          />
        </Card>
      </div>

      {/* Revenue by Category + Daily Visitors */}
      <div
        className="grid"
        style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '28px' }}
      >
        {/* Revenue by Category */}
        <Card delay={6}>
          <h3
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '4px',
            }}
          >
            Revenue by Category
          </h3>
          <p
            style={{
              fontSize: '13px',
              color: 'var(--text-tertiary)',
              marginBottom: '16px',
            }}
          >
            Top performing product categories
          </p>
          <BarChartComponent
            data={categoryRevenueData}
            dataKey="value"
            height={320}
            colorful
            layout="horizontal"
          />
        </Card>

        {/* Daily Visitors */}
        <Card delay={7}>
          <h3
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '4px',
            }}
          >
            Daily Visitors & Conversions
          </h3>
          <p
            style={{
              fontSize: '13px',
              color: 'var(--text-tertiary)',
              marginBottom: '16px',
            }}
          >
            This week's traffic overview
          </p>
          <BarChartComponent
            data={dailyVisitorsData}
            dataKey="visitors"
            secondaryDataKey="conversions"
            color="#8b5cf6"
            secondaryColor="#f59e0b"
            height={320}
            showLegend
          />
        </Card>
      </div>

      {/* Top Products Table */}
      <Card delay={8}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
          }}
        >
          <div>
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              Top Performing Products
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
              Products generating the most revenue
            </p>
          </div>
          <BarChart3 size={20} style={{ color: 'var(--text-tertiary)' }} />
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr
                style={{
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                {['#', 'Product', 'Sales', 'Revenue', 'Growth'].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'var(--text-tertiary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topProductsData.map((product, idx) => (
                <motion.tr
                  key={product.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  style={{
                    borderBottom: '1px solid var(--border-light)',
                    transition: 'var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  <td
                    style={{
                      padding: '14px 16px',
                      fontWeight: 700,
                      color: 'var(--text-tertiary)',
                      width: '50px',
                    }}
                  >
                    {idx + 1}
                  </td>
                  <td
                    style={{
                      padding: '14px 16px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {product.name}
                  </td>
                  <td
                    style={{
                      padding: '14px 16px',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {product.sales.toLocaleString()}
                  </td>
                  <td
                    style={{
                      padding: '14px 16px',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {formatCurrency(product.revenue)}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      {product.growth >= 0 ? (
                        <TrendingUp
                          size={14}
                          style={{ color: 'var(--success-500)' }}
                        />
                      ) : (
                        <TrendingDown
                          size={14}
                          style={{ color: 'var(--danger-500)' }}
                        />
                      )}
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color:
                            product.growth >= 0
                              ? 'var(--success-500)'
                              : 'var(--danger-500)',
                        }}
                      >
                        {formatPercentage(product.growth)}
                      </span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Responsive fix */}
      <style>{`
        @media (max-width: 1024px) {
          .grid[style*="2fr 1fr"],
          .grid[style*="1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AnalyticsPage;