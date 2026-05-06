// ============================================
// ORDERS PAGE - FIXED
// ============================================

import React, { useEffect, useState, useCallback } from 'react';
import {
  Eye,
  ChevronDown,
  Package as PackageIcon,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import SearchInput from '../../components/common/SearchInput';
import Pagination from '../../components/common/Pagination';
import { TableSkeleton } from '../../components/common/Skeleton';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import useDebounce from '../../hooks/useDebounce';
import {
  fetchOrders,
  updateOrderStatus,
  selectOrders,
  selectFilteredOrders,
  selectPaginatedOrders,
  selectOrdersStatus,
  selectOrdersTotal,
  selectOrdersCurrentPage,
  selectOrdersPageSize,
  selectStatusFilter,
  selectOrderSearchQuery,
  selectOrderUpdateStatus,
  setCurrentPage,
  setStatusFilter,
  setSearchQuery,
  resetUpdateStatus,
} from '../../store/slices/ordersSlice';
import { ORDER_STATUS_CONFIG } from '../../utils/constants';
import {
  formatCurrency,
  formatDate,
  formatRelativeTime,
  getInitials,
} from '../../utils/formatters';
import type { Order, OrderStatus, TableColumn, BadgeVariant } from '../../types';

// ─── Status Maps ──────────────────────────────

const statusBadgeMap: Record<OrderStatus, BadgeVariant> = {
  pending: 'warning',
  processing: 'info',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'danger',
  refunded: 'gray',
};

const statusIconMap: Record<OrderStatus, React.ReactNode> = {
  pending: <Clock size={14} />,
  processing: <RefreshCw size={14} />,
  shipped: <Truck size={14} />,
  delivered: <CheckCircle size={14} />,
  cancelled: <XCircle size={14} />,
  refunded: <RefreshCw size={14} />,
};

const filterTabs: { label: string; value: OrderStatus | 'all' }[] = [
  { label: 'All Orders', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
];

// ─── Component ────────────────────────────────

const OrdersPage: React.FC = () => {
  const dispatch = useAppDispatch();

  // Redux state
  const allOrders = useAppSelector(selectOrders);
  const filteredOrders = useAppSelector(selectFilteredOrders);
  // FIXED: استخدمنا selectPaginatedOrders للـ Table
  const paginatedOrders = useAppSelector(selectPaginatedOrders);
  const status = useAppSelector(selectOrdersStatus);
  const totalCount = useAppSelector(selectOrdersTotal);
  const currentPage = useAppSelector(selectOrdersCurrentPage);
  const pageSize = useAppSelector(selectOrdersPageSize);
  const statusFilter = useAppSelector(selectStatusFilter);
  const searchQuery = useAppSelector(selectOrderSearchQuery);
  const updateStatus = useAppSelector(selectOrderUpdateStatus);

  // Local state
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState<number | null>(
    null
  );
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const debouncedSearch = useDebounce(localSearch, 400);

  // Fetch orders on mount
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchOrders({ limit: 30 }));
    }
  }, [dispatch, status]);

  // FIXED: sync debounced search - دمجنا الـ effects في واحد
  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
    dispatch(setCurrentPage(1));
  }, [debouncedSearch, dispatch]);

  // Handle status update success
  useEffect(() => {
    if (updateStatus === 'succeeded') {
      toast.success('Order status updated!');
      dispatch(resetUpdateStatus());
    }
  }, [updateStatus, dispatch]);

  // FIXED: Close dropdown on scroll
  useEffect(() => {
    const handleScroll = (): void => setShowStatusDropdown(null);
    window.addEventListener('scroll', handleScroll, true);
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, []);

  // Handlers
  const handleStatusChange = useCallback(
    (orderId: number, newStatus: OrderStatus) => {
      dispatch(updateOrderStatus({ id: orderId, status: newStatus }));
      setShowStatusDropdown(null);
    },
    [dispatch]
  );

  const handleViewOrder = useCallback((order: Order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  }, []);

  // Table columns
  const columns: TableColumn<Order>[] = [
    {
      key: 'orderId',
      header: 'Order ID',
      width: '12%',
      render: (order: Order) => (
        <span
          style={{
            fontSize: '13px',
            fontWeight: 700,
            color: 'var(--primary-500)',
          }}
        >
          #{order.orderId}
        </span>
      ),
    },
    {
      key: 'customer',
      header: 'Customer',
      width: '22%',
      render: (order: Order) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            {order.customerAvatar ? (
              <img
                src={order.customerAvatar}
                alt={order.customerName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: 'var(--primary-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--primary-600)',
                }}
              >
                {getInitials(
                  order.customerName.split(' ')[0],
                  order.customerName.split(' ')[1]
                )}
              </div>
            )}
          </div>
          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {order.customerName}
            </p>
            <p style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
              {order.customerEmail}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      render: (order: Order) => (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
            {formatDate(order.createdAt)}
          </p>
          <p style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
            {formatRelativeTime(order.createdAt)}
          </p>
        </div>
      ),
    },
    {
      key: 'items',
      header: 'Items',
      render: (order: Order) => (
        <span style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
          {order.totalQuantity} items
        </span>
      ),
    },
    {
      key: 'total',
      header: 'Total',
      sortable: true,
      render: (order: Order) => (
        <span
          style={{
            fontSize: '14px',
            fontWeight: 700,
            color: 'var(--text-primary)',
          }}
        >
          {formatCurrency(order.total)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (order: Order) => {
        const config = ORDER_STATUS_CONFIG[order.status];
        return (
          <div style={{ position: 'relative' }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowStatusDropdown(
                  showStatusDropdown === order.id ? null : order.id
                );
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0',
                cursor: 'pointer',
                background: 'transparent',
              }}
            >
              <Badge variant={statusBadgeMap[order.status]} dot size="sm">
                {config?.label || order.status}
              </Badge>
              <ChevronDown
                size={12}
                style={{ color: 'var(--text-tertiary)' }}
              />
            </button>

            {showStatusDropdown === order.id && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 4px)',
                  left: 0,
                  width: '180px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-sm)',
                  boxShadow: 'var(--shadow-lg)',
                  zIndex: 50,
                  overflow: 'hidden',
                  padding: '4px',
                }}
              >
                {(Object.keys(ORDER_STATUS_CONFIG) as OrderStatus[]).map(
                  (s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(order.id, s)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        width: '100%',
                        padding: '8px 12px',
                        fontSize: '13px',
                        color:
                          order.status === s
                            ? 'var(--primary-500)'
                            : 'var(--text-secondary)',
                        fontWeight: order.status === s ? 600 : 400,
                        cursor: 'pointer',
                        borderRadius: 'var(--border-radius-xs)',
                        background:
                          order.status === s
                            ? 'var(--primary-50)'
                            : 'transparent',
                        transition: 'var(--transition-fast)',
                      }}
                      onMouseEnter={(e) => {
                        if (order.status !== s) {
                          e.currentTarget.style.background = 'var(--bg-hover)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (order.status !== s) {
                          e.currentTarget.style.background = 'transparent';
                        }
                      }}
                    >
                      {statusIconMap[s]}
                      {ORDER_STATUS_CONFIG[s].label}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        );
      },
    },
    {
      key: 'actions',
      header: '',
      width: '60px',
      render: (order: Order) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleViewOrder(order);
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px',
            borderRadius: 'var(--border-radius-xs)',
            color: 'var(--text-tertiary)',
            cursor: 'pointer',
            transition: 'var(--transition-fast)',
          }}
          title="View Details"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--primary-50)';
            e.currentTarget.style.color = 'var(--primary-500)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--text-tertiary)';
          }}
        >
          <Eye size={16} />
        </button>
      ),
    },
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Orders</h1>
          <p className="page-subtitle">
            Manage and track all customer orders ({totalCount} total)
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <Card
        padding="0"
        animate={false}
        style={{ marginBottom: '20px', overflow: 'visible' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', gap: '0', overflowX: 'auto' }}>
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  dispatch(setStatusFilter(tab.value));
                  dispatch(setCurrentPage(1));
                }}
                style={{
                  padding: '16px 20px',
                  fontSize: '13px',
                  fontWeight: statusFilter === tab.value ? 600 : 500,
                  color:
                    statusFilter === tab.value
                      ? 'var(--primary-500)'
                      : 'var(--text-tertiary)',
                  borderBottom:
                    statusFilter === tab.value
                      ? '2px solid var(--primary-500)'
                      : '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                  whiteSpace: 'nowrap',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (statusFilter !== tab.value) {
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (statusFilter !== tab.value) {
                    e.currentTarget.style.color = 'var(--text-tertiary)';
                  }
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ padding: '12px 0' }}>
            <SearchInput
              value={localSearch}
              onChange={setLocalSearch}
              placeholder="Search orders..."
              width="260px"
            />
          </div>
        </div>
      </Card>

      {/* Table */}
      {status === 'loading' && allOrders.length === 0 ? (
        <TableSkeleton rows={8} cols={7} />
      ) : (
        <>
          {/* FIXED: بنستخدم paginatedOrders مش filteredOrders */}
          <Table<Order>
            columns={columns}
            data={paginatedOrders}
            keyExtractor={(o) => o.id}
            onRowClick={handleViewOrder}
            emptyMessage="No orders found"
          />

          {/* FIXED: totalItems هو filteredOrders.length مش totalCount */}
          <Pagination
            currentPage={currentPage}
            totalItems={filteredOrders.length}
            pageSize={pageSize}
            onPageChange={(page) => dispatch(setCurrentPage(page))}
            showPageSize={false}
          />
        </>
      )}

      {/* Order Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedOrder(null);
          setShowStatusDropdown(null);
        }}
        title={`Order #${selectedOrder?.orderId || ''}`}
        size="lg"
      >
        {selectedOrder && (
          <div>
            {/* Order Summary */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '16px',
                padding: '16px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--border-radius-sm)',
                marginBottom: '24px',
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-tertiary)',
                    marginBottom: '4px',
                  }}
                >
                  Status
                </p>
                <Badge variant={statusBadgeMap[selectedOrder.status]} dot>
                  {ORDER_STATUS_CONFIG[selectedOrder.status]?.label}
                </Badge>
              </div>
              <div>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-tertiary)',
                    marginBottom: '4px',
                  }}
                >
                  Total Amount
                </p>
                <p
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {formatCurrency(selectedOrder.total)}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-tertiary)',
                    marginBottom: '4px',
                  }}
                >
                  Payment
                </p>
                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  {selectedOrder.paymentMethod}
                </p>
              </div>
            </div>

            {/* Customer Info */}
            <h4
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              Customer Information
            </h4>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--border-radius-sm)',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                }}
              >
                {selectedOrder.customerAvatar ? (
                  <img
                    src={selectedOrder.customerAvatar}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'var(--primary-100)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary-600)',
                      fontWeight: 700,
                      fontSize: '14px',
                    }}
                  >
                    {getInitials(
                      selectedOrder.customerName.split(' ')[0],
                      selectedOrder.customerName.split(' ')[1]
                    )}
                  </div>
                )}
              </div>
              <div>
                <p
                  style={{
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                  }}
                >
                  {selectedOrder.customerName}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                  {selectedOrder.customerEmail}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <h4
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              Order Items ({selectedOrder.totalQuantity})
            </h4>
            <div
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius-sm)',
                overflow: 'hidden',
                marginBottom: '24px',
              }}
            >
              {selectedOrder.products.map((item, idx) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderBottom:
                      idx < selectedOrder.products.length - 1
                        ? '1px solid var(--border-light)'
                        : 'none',
                  }}
                >
                  {item.thumbnail && (
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--border-radius-xs)',
                        objectFit: 'cover',
                      }}
                    />
                  )}
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {item.title}
                    </p>
                    <p
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-tertiary)',
                      }}
                    >
                      Qty: {item.quantity} × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: '14px',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {formatCurrency(item.total)}
                  </span>
                </div>
              ))}

              {/* Total */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  background: 'var(--bg-secondary)',
                  borderTop: '1px solid var(--border-color)',
                }}
              >
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontSize: '16px',
                    fontWeight: 800,
                    color: 'var(--primary-500)',
                  }}
                >
                  {formatCurrency(selectedOrder.total)}
                </span>
              </div>
            </div>

            {/* Shipping */}
            <h4
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '8px',
              }}
            >
              Shipping Address
            </h4>
            <p
              style={{
                fontSize: '14px',
                color: 'var(--text-secondary)',
                padding: '12px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--border-radius-sm)',
              }}
            >
              {selectedOrder.shippingAddress}
            </p>
          </div>
        )}
      </Modal>

      {/* FIXED: Close dropdown on outside click */}
      {showStatusDropdown !== null && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 40 }}
          onClick={() => setShowStatusDropdown(null)}
        />
      )}
    </div>
  );
};

export default OrdersPage;