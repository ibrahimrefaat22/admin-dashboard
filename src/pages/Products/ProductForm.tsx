// ============================================
// PRODUCT FORM - FIXED
// ============================================

import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import Button from '../../components/common/Button';
import type { Product, ProductFormData } from '../../types';

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  loading?: boolean;
}

const initialFormData: ProductFormData = {
  title: '',
  description: '',
  price: 0,
  discountPercentage: 0,
  stock: 0,
  brand: '',
  category: '',
  thumbnail: '',
  images: [],
};

const ProductForm: React.FC<ProductFormProps> = ({
  product,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProductFormData, string>>
  >({});

  const isEditing = !!product;

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title,
        description: product.description,
        price: product.price,
        discountPercentage: product.discountPercentage,
        stock: product.stock,
        brand: product.brand,
        category: product.category,
        thumbnail: product.thumbnail,
        images: product.images || [],
      });
    } else {
      setFormData(initialFormData);
    }
    setErrors({});
  }, [product]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
    if (errors[name as keyof ProductFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ProductFormData, string>> = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim())
      newErrors.description = 'Description is required';
    if (formData.price <= 0) newErrors.price = 'Price must be greater than 0';
    if (formData.stock < 0) newErrors.stock = 'Stock cannot be negative';
    if (!formData.brand.trim()) newErrors.brand = 'Brand is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  // ─── Styles ──────────────────────────────────

  const getInputStyle = (hasError: boolean): React.CSSProperties => ({
    width: '100%',
    height: '42px',
    padding: '0 14px',
    fontSize: '14px',
    color: 'var(--text-primary)',
    background: 'var(--bg-secondary)',
    border: `1.5px solid ${hasError ? 'var(--danger-500)' : 'var(--border-color)'}`,
    borderRadius: 'var(--border-radius-sm)',
    transition: 'var(--transition-fast)',
    outline: 'none',
  });

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    marginBottom: '6px',
  };

  const errorTextStyle: React.CSSProperties = {
    fontSize: '12px',
    color: 'var(--danger-500)',
    marginTop: '4px',
  };

  // FIXED: onFocus لا يمسح الـ error style
  const handleFocus = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    fieldName: keyof ProductFormData
  ): void => {
    if (!errors[fieldName]) {
      e.target.style.borderColor = 'var(--primary-400)';
      e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)';
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    fieldName: keyof ProductFormData
  ): void => {
    if (!errors[fieldName]) {
      e.target.style.borderColor = 'var(--border-color)';
      e.target.style.boxShadow = 'none';
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}
      >
        {/* Title */}
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Product Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter product title"
            style={getInputStyle(!!errors.title)}
            onFocus={(e) => handleFocus(e, 'title')}
            onBlur={(e) => handleBlur(e, 'title')}
          />
          {errors.title && <p style={errorTextStyle}>{errors.title}</p>}
        </div>

        {/* Description */}
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows={4}
            style={{
              ...getInputStyle(!!errors.description),
              height: 'auto',
              padding: '12px 14px',
              resize: 'vertical',
              minHeight: '100px',
            }}
            onFocus={(e) => handleFocus(e, 'description')}
            onBlur={(e) => handleBlur(e, 'description')}
          />
          {errors.description && (
            <p style={errorTextStyle}>{errors.description}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label style={labelStyle}>Price ($) *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            min="0"
            step="0.01"
            style={getInputStyle(!!errors.price)}
            onFocus={(e) => handleFocus(e, 'price')}
            onBlur={(e) => handleBlur(e, 'price')}
          />
          {errors.price && <p style={errorTextStyle}>{errors.price}</p>}
        </div>

        {/* Discount */}
        <div>
          <label style={labelStyle}>Discount (%)</label>
          <input
            type="number"
            name="discountPercentage"
            value={formData.discountPercentage}
            onChange={handleChange}
            placeholder="0"
            min="0"
            max="100"
            step="0.1"
            style={getInputStyle(false)}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--primary-400)';
              e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--border-color)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Stock */}
        <div>
          <label style={labelStyle}>Stock *</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
            min="0"
            style={getInputStyle(!!errors.stock)}
            onFocus={(e) => handleFocus(e, 'stock')}
            onBlur={(e) => handleBlur(e, 'stock')}
          />
          {errors.stock && <p style={errorTextStyle}>{errors.stock}</p>}
        </div>

        {/* Brand */}
        <div>
          <label style={labelStyle}>Brand *</label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Enter brand name"
            style={getInputStyle(!!errors.brand)}
            onFocus={(e) => handleFocus(e, 'brand')}
            onBlur={(e) => handleBlur(e, 'brand')}
          />
          {errors.brand && <p style={errorTextStyle}>{errors.brand}</p>}
        </div>

        {/* Category */}
        <div>
          <label style={labelStyle}>Category *</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g. smartphones, laptops"
            style={getInputStyle(!!errors.category)}
            onFocus={(e) => handleFocus(e, 'category')}
            onBlur={(e) => handleBlur(e, 'category')}
          />
          {errors.category && <p style={errorTextStyle}>{errors.category}</p>}
        </div>

        {/* Thumbnail */}
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Thumbnail URL</label>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input
              type="url"
              name="thumbnail"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              style={{ ...getInputStyle(false), flex: 1 }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--primary-400)';
                e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.style.boxShadow = 'none';
              }}
            />
            {formData.thumbnail && (
              <img
                src={formData.thumbnail}
                alt="Preview"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: 'var(--border-radius-xs)',
                  objectFit: 'cover',
                  border: '1px solid var(--border-color)',
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          marginTop: '28px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-color)',
        }}
      >
        <Button variant="secondary" onClick={onCancel} icon={<X size={16} />}>
          Cancel
        </Button>
        <Button
          variant="primary"
          type="submit"
          loading={loading}
          icon={<Save size={16} />}
        >
          {isEditing ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;