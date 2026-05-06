// ============================================
// OVERVIEW PAGE (Dashboard Home)
// ============================================

import React, { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  TrendingUp,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import Card, { StatCard } from '../../components/common/Card';
import { CardGridSkeleton } from '../../components/common/Skeleton';
import Badge from '../../components/common/Badge';
import AreaChartComponent from '../../components/charts/AreaChartComponent';
import BarChartComponent from '../../components/charts/BarChartComponent';
import PieChartComponent from '../../components/charts/PieChartComponent';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { fetchProducts, selectProducts, selectProductsStatus } from '../../store/slices/productsSlice';
import { fetchOrders, selectOrders, selectOrdersStatus } from '../../store/slices/ordersSlice';
import { fetchUsers, selectUsers, selectUsersStatus } from '../../store/slices/usersSlice';
import { formatCurrency, formatDate, formatRelativeTime, getInitials } from '../../utils/formatters';
import { ORDER_STATUS_CONFIG } from '../../utils/constants';
import type { ChartDataPoint, OrderStatus } from '../../types';

// ─── Mock Chart Data ────────────────────────

const revenueChartData: ChartDataPoint[] = [
  { name: 'Jan', revenue: 18500, orders: 12400 },
  { name: 'Feb', revenue: 22300, orders: 15800 },
  { name: 'Mar', revenue: 19800, orders: 13200 },
  { name: 'Apr', revenue: 27600, orders: 19100 },
  { name: 'May', revenue: 31200, orders: 21500 },
  { name: 'Jun', revenue: 28900, orders: 20100 },
  { name: 'Jul', revenue: 35400, orders: 24300 },
  { name: 'Aug', revenue: 33100, orders: 22800 },
  { name: 'Sep', revenue: 38700, orders: 26200 },
  { name: 'Oct', revenue: 42300, orders: 29400 },
  { name: 'Nov', revenue: 45800, orders: 31600 },
  { name: 'Dec', revenue: 51200, orders: 35100 },
];

const categoryData: ChartDataPoint[] = [
  { name: 'Smartphones', value: 4200 },
  { name: 'Laptops', value: 3100 },
  { name: 'Accessories', value: 2800 },
  { name: 'Tablets', value: 1900 },
  { name: 'Audio', value: 1600 },
  { name: 'Wearables', value: 1200 },
];

const weeklyOrdersData: ChartDataPoint[] = [
  { name: 'Mon', value: 145 },
  { name: 'Tue', value: 189 },
  { name: 'Wed', value: 167 },
  { name: 'Thu', value: 210 },
  { name: 'Fri', value: 234 },
  { name: 'Sat', value: 178 },
  { name: 'Sun', value: 98 },
];

const OverviewPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const orders = useAppSelector(selectOrders);
  const users = useAppSelector(selectUsers);
  const productsStatus = useAppSelector(selectProductsStatus);
  const ordersStatus = useAppSelector(selectOrdersStatus);
  const usersStatus = useAppSelector(selectUsersStatus);

  const isLoading =
    productsStatus === 'loading' ||
    ordersStatus === 'loading' ||
    usersStatus === 'loading';

  // Fetch data on mount
  useEffect(() => {
    if (productsStatus === 'idle') {
      dispatch(fetchProducts({ limit: 30 }));
    }
    if (ordersStatus === 'idle') {
      dispatch(fetchOrders({ limit: 20 }));
    }
    if (usersStatus === 'idle') {
      dispatch(fetchUsers({ limit: 20 }));
    }
  }, [dispatch, productsStatus, ordersStatus, usersStatus]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    return {
      revenue: totalRevenue || 248750,
      orders: orders.length || 1284,
      users: users.length || 8420,
      products: products.length || 356,
    };
  }, [orders, users, products]);

  // Recent orders for the table
  const recentOrders = useMemo(() => {
    return orders.slice(0, 6);
  }, [orders]);

  // Top products
  const topProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);
  }, [products]);

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">
            Welcome back! Here's what's happening with your store today.
          </p>
        </div>
        <div className="page-actions">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: 'var(--border-radius-sm)',
              background: 'var(--bg-tertiary)',
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}
          >
            <Clock size={14} />
            <span>{formatDate(new Date(), { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {isLoading ? (
        <CardGridSkeleton count={4} />
      ) : (
        <div className="grid grid-cols-4" style={{ marginBottom: '28px' }}>
          <StatCard
            title="Total Revenue"
            value={formatCurrency(stats.revenue)}
            change={12.5}
            icon={<DollarSign size={24} />}
            color="blue"
            delay={0}
          />
          <StatCard
            title="Total Orders"
            value={stats.orders.toLocaleString()}
            change={8.2}
            icon={<ShoppingBag size={24} />}
            color="green"
            delay={1}
          />
          <StatCard
            title="Total Users"
            value={stats.users.toLocaleString()}
            change={14.6}
            icon={<Users size={24} />}
            color="purple"
            delay={2}
          />
          <StatCard
            title="Products"
            value={stats.products.toLocaleString()}
            change={-2.4}
            icon={<Package size={24} />}
            color="orange"
            delay={3}
          />
        </div>
      )}

      {/* Charts Row */}
      <div
        className="grid grid-cols-3"
        style={{
          marginBottom: '28px',
          gridTemplateColumns: '2fr 1fr',
        }}
      >
        {/* Revenue Chart */}
        <Card delay={4}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '4px',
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
                Revenue Overview
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
                Monthly revenue & orders for this year
              </p>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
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
                  Revenue
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '3px',
                    background: '#8b5cf6',
                  }}
                />
                <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                  Orders
                </span>
              </div>
            </div>
          </div>
          <AreaChartComponent
            data={revenueChartData}
            dataKey="revenue"
            secondaryDataKey="orders"
            color="#3b82f6"
            secondaryColor="#8b5cf6"
            height={320}
            isCurrency
          />
        </Card>

        {/* Category Distribution */}
        <Card delay={5}>
          <h3
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '4px',
            }}
          >
            Sales by Category
          </h3>
          <p
            style={{
              fontSize: '13px',
              color: 'var(--text-tertiary)',
              marginBottom: '8px',
            }}
          >
            Product distribution
          </p>
          <PieChartComponent
            data={categoryData}
            height={300}
            innerRadius={60}
            outerRadius={100}
          />
        </Card>
      </div>

      {/* Bottom Row */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: '1.2fr 1fr',
          marginBottom: '28px',
        }}
      >
        {/* Recent Orders */}
        <Card delay={6}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
            }}
          >
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: 'var(--text-primary)',
              }}
            >
              Recent Orders
            </h3>
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '13px',
                color: 'var(--primary-500)',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              View All
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Table Header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.2fr 0.8fr 0.8fr',
                gap: '12px',
                padding: '10px 0',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              {['Order ID', 'Customer', 'Amount', 'Status'].map((h) => (
                <span
                  key={h}
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--text-tertiary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  {h}
                </span>
              ))}
            </div>

            {/* Table Rows */}
            {recentOrders.map((order, idx) => {
              const statusConfig = ORDER_STATUS_CONFIG[order.status as OrderStatus];
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr 0.8fr 0.8fr',
                    gap: '12px',
                    padding: '14px 0',
                    borderBottom: '1px solid var(--border-light)',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--primary-500)',
                    }}
                  >
                    #{order.orderId}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${
                          ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#22c55e', '#14b8a6'][
                            idx % 6
                          ]
                        }, ${
                          ['#2563eb', '#7c3aed', '#db2777', '#d97706', '#16a34a', '#0d9488'][
                            idx % 6
                          ]
                        })`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '11px',
                        fontWeight: 700,
                      }}
                    >
                      {getInitials(
                        order.customerName.split(' ')[0],
                        order.customerName.split(' ')[1]
                      )}
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: '13px',
                          fontWeight: 500,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {order.customerName}
                      </p>
                      <p style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
                        {formatRelativeTime(order.createdAt)}
                      </p>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {formatCurrency(order.total)}
                  </span>
                  <Badge
                    variant={
                      order.status === 'delivered'
                        ? 'success'
                        : order.status === 'pending'
                        ? 'warning'
                        : order.status === 'cancelled'
                        ? 'danger'
                        : order.status === 'shipped'
                        ? 'primary'
                        : 'info'
                    }
                    dot
                    size="sm"
                  >
                    {statusConfig?.label || order.status}
                  </Badge>
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Top Products + Weekly Orders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Weekly Orders Chart */}
          <Card delay={7}>
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              Weekly Orders
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                marginBottom: '12px',
              }}
            >
              Orders this week
            </p>
            <BarChartComponent
              data={weeklyOrdersData}
              dataKey="value"
              color="#22c55e"
              height={200}
              colorful
            />
          </Card>

          {/* Top Products */}
          <Card delay={8}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
              }}
            >
              <h3
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}
              >
                Top Products
              </h3>
              <TrendingUp size={18} style={{ color: 'var(--text-tertiary)' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {topProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px',
                    borderRadius: 'var(--border-radius-sm)',
                    transition: 'var(--transition-fast)',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--bg-hover)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--border-radius-xs)',
                      objectFit: 'cover',
                      border: '1px solid var(--border-color)',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {product.title}
                    </p>
                    <p style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      ⭐ {product.rating.toFixed(1)} · {product.stock} in stock
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: '14px',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {formatCurrency(product.price)}
                  </span>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          .grid[style*="2fr 1fr"],
          .grid[style*="1.2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default OverviewPage;