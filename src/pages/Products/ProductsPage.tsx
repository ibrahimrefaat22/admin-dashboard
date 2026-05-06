// ============================================
// PRODUCTS PAGE - FIXED
// ============================================

import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Edit2, Trash2, Eye, Star, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import SearchInput from '../../components/common/SearchInput';
import Pagination from '../../components/common/Pagination';
import { TableSkeleton } from '../../components/common/Skeleton';
import ProductForm from './ProductForm';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import useDebounce from '../../hooks/useDebounce';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  selectProducts,
  selectProductsStatus,
  selectProductsTotal,
  selectCurrentPage,
  selectPageSize,
  selectSearchQuery,
  selectCreateStatus,
  selectUpdateStatus,
  selectDeleteStatus,
  setCurrentPage,
  setPageSize,
  setSearchQuery,
  resetCreateStatus,
  resetUpdateStatus,
  resetDeleteStatus,
} from '../../store/slices/productsSlice';
import {
  formatCurrency,
  truncateText,
  getRatingColor,
} from '../../utils/formatters';
import type { Product, ProductFormData, TableColumn } from '../../types';

const ProductsPage: React.FC = () => {
  const dispatch = useAppDispatch();

  // Redux state
  const products = useAppSelector(selectProducts);
  const status = useAppSelector(selectProductsStatus);
  const totalCount = useAppSelector(selectProductsTotal);
  const currentPage = useAppSelector(selectCurrentPage);
  const pageSize = useAppSelector(selectPageSize);
  const searchQuery = useAppSelector(selectSearchQuery);
  const createStatus = useAppSelector(selectCreateStatus);
  const updateStatus = useAppSelector(selectUpdateStatus);
  const deleteStatus = useAppSelector(selectDeleteStatus);

  // Local state
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const debouncedSearch = useDebounce(localSearch, 400);

  // FIXED: دمجنا الـ effects - مش بيعمل double fetch
  useEffect(() => {
    const skip = (currentPage - 1) * pageSize;
    dispatch(
      fetchProducts({ limit: pageSize, skip, search: debouncedSearch })
    );
  }, [dispatch, currentPage, pageSize, debouncedSearch]);

  // Sync search to redux
  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  // Handle CRUD success
  useEffect(() => {
    if (createStatus === 'succeeded') {
      toast.success('Product created successfully!');
      setShowFormModal(false);
      dispatch(resetCreateStatus());
    }
    if (updateStatus === 'succeeded') {
      toast.success('Product updated successfully!');
      setShowFormModal(false);
      setSelectedProduct(null);
      dispatch(resetUpdateStatus());
    }
    if (deleteStatus === 'succeeded') {
      toast.success('Product deleted successfully!');
      setShowDeleteModal(false);
      setSelectedProduct(null);
      dispatch(resetDeleteStatus());
    }
  }, [createStatus, updateStatus, deleteStatus, dispatch]);

  // Handlers
  const handleCreate = (): void => {
    setSelectedProduct(null);
    setShowFormModal(true);
  };

  const handleEdit = (product: Product): void => {
    setSelectedProduct(product);
    setShowFormModal(true);
  };

  const handleView = (product: Product): void => {
    setSelectedProduct(product);
    setShowViewModal(true);
  };

  const handleDeleteClick = (product: Product): void => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const handleFormSubmit = useCallback(
    (data: ProductFormData): void => {
      if (selectedProduct) {
        dispatch(updateProduct({ id: selectedProduct.id, data }));
      } else {
        dispatch(createProduct(data));
      }
    },
    [dispatch, selectedProduct]
  );

  const handleDeleteConfirm = useCallback((): void => {
    if (selectedProduct) {
      dispatch(deleteProduct(selectedProduct.id));
    }
  }, [dispatch, selectedProduct]);

  // Table columns
  const columns: TableColumn<Product>[] = [
    {
      key: 'product',
      header: 'Product',
      width: '30%',
      render: (product: Product) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--border-radius-sm)',
              objectFit: 'cover',
              border: '1px solid var(--border-color)',
            }}
          />
          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '2px',
              }}
            >
              {truncateText(product.title, 35)}
            </p>
            <p style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
              {product.brand}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (product: Product) => (
        <Badge variant="gray" size="sm">
          {product.category}
        </Badge>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      sortable: true,
      render: (product: Product) => (
        <div>
          <span
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            {formatCurrency(product.price)}
          </span>
          {product.discountPercentage > 0 && (
            <span
              style={{
                fontSize: '11px',
                color: 'var(--success-500)',
                marginLeft: '6px',
                fontWeight: 600,
              }}
            >
              -{product.discountPercentage.toFixed(0)}%
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'stock',
      header: 'Stock',
      sortable: true,
      render: (product: Product) => (
        <Badge
          variant={
            product.stock > 50
              ? 'success'
              : product.stock > 10
              ? 'warning'
              : 'danger'
          }
          dot
          size="sm"
        >
          {product.stock} units
        </Badge>
      ),
    },
    {
      key: 'rating',
      header: 'Rating',
      sortable: true,
      render: (product: Product) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Star
            size={14}
            fill={getRatingColor(product.rating)}
            color={getRatingColor(product.rating)}
          />
          <span
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--text-primary)',
            }}
          >
            {product.rating.toFixed(1)}
          </span>
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '120px',
      render: (product: Product) => (
        <div style={{ display: 'flex', gap: '4px' }}>
          {/* View */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleView(product);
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
            title="View"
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

          {/* Edit */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(product);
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
            title="Edit"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--warning-50)';
              e.currentTarget.style.color = 'var(--warning-500)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-tertiary)';
            }}
          >
            <Edit2 size={16} />
          </button>

          {/* Delete */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick(product);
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
            title="Delete"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--danger-50)';
              e.currentTarget.style.color = 'var(--danger-500)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-tertiary)';
            }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">
            Manage your product inventory ({totalCount} total)
          </p>
        </div>
        <div className="page-actions">
          <Button
            variant="primary"
            icon={<Plus size={18} />}
            onClick={handleCreate}
          >
            Add Product
          </Button>
        </div>
      </div>

      {/* Filters Bar */}
      <Card
        padding="16px 20px"
        animate={false}
        style={{ marginBottom: '20px' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <SearchInput
            value={localSearch}
            onChange={(val) => {
              setLocalSearch(val);
              dispatch(setCurrentPage(1));
            }}
            placeholder="Search products..."
            width="320px"
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Button variant="ghost" size="sm" icon={<Filter size={15} />}>
              Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Table */}
      {status === 'loading' && products.length === 0 ? (
        <TableSkeleton rows={8} cols={6} />
      ) : (
        <>
          <Table<Product>
            columns={columns}
            data={products}
            keyExtractor={(p) => p.id}
            onRowClick={handleView}
            emptyMessage="No products found"
          />

          <Pagination
            currentPage={currentPage}
            totalItems={totalCount}
            pageSize={pageSize}
            onPageChange={(page) => dispatch(setCurrentPage(page))}
            onPageSizeChange={(size) => {
              dispatch(setPageSize(size));
              dispatch(setCurrentPage(1));
            }}
          />
        </>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={showFormModal}
        onClose={() => {
          setShowFormModal(false);
          setSelectedProduct(null);
        }}
        title={selectedProduct ? 'Edit Product' : 'Add New Product'}
        size="lg"
      >
        <ProductForm
          product={selectedProduct}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowFormModal(false);
            setSelectedProduct(null);
          }}
          loading={createStatus === 'loading' || updateStatus === 'loading'}
        />
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedProduct(null);
        }}
        title="Delete Product"
        size="sm"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setShowDeleteModal(false);
                setSelectedProduct(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteConfirm}
              loading={deleteStatus === 'loading'}
              icon={<Trash2 size={16} />}
            >
              Delete
            </Button>
          </>
        }
      >
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          {selectedProduct?.thumbnail && (
            <img
              src={selectedProduct.thumbnail}
              alt={selectedProduct.title}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: 'var(--border-radius-sm)',
                objectFit: 'cover',
                margin: '0 auto 16px',
                border: '1px solid var(--border-color)',
              }}
            />
          )}
          <p
            style={{
              fontSize: '15px',
              color: 'var(--text-primary)',
              marginBottom: '8px',
            }}
          >
            Are you sure you want to delete{' '}
            <strong>{selectedProduct?.title}</strong>?
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
            This action cannot be undone.
          </p>
        </div>
      </Modal>

      {/* View Product Modal */}
      <Modal
        isOpen={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedProduct(null);
        }}
        title="Product Details"
        size="md"
      >
        {selectedProduct && (
          <div>
            <div
              style={{
                width: '100%',
                height: '220px',
                borderRadius: 'var(--border-radius)',
                overflow: 'hidden',
                marginBottom: '20px',
                background: 'var(--bg-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={selectedProduct.thumbnail}
                alt={selectedProduct.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>

            <h3
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '8px',
              }}
            >
              {selectedProduct.title}
            </h3>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '16px',
                flexWrap: 'wrap',
              }}
            >
              <Badge variant="gray">{selectedProduct.category}</Badge>
              <Badge variant="primary">{selectedProduct.brand}</Badge>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                <span style={{ fontSize: '13px', fontWeight: 600 }}>
                  {selectedProduct.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <p
              style={{
                fontSize: '14px',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '20px',
              }}
            >
              {selectedProduct.description}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                padding: '16px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--border-radius-sm)',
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
                  Price
                </p>
                <p
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {formatCurrency(selectedProduct.price)}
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
                  Discount
                </p>
                <p
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--success-500)',
                  }}
                >
                  {selectedProduct.discountPercentage.toFixed(1)}%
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
                  Stock
                </p>
                <p
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {selectedProduct.stock} units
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
                  Status
                </p>
                <Badge
                  variant={selectedProduct.stock > 0 ? 'success' : 'danger'}
                  dot
                >
                  {selectedProduct.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </Badge>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProductsPage;