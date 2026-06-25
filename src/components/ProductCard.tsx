import React from 'react';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../store/cartStore';
import { useCartStore } from '../store/cartStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'software': return '#38bdf8';
      case 'course': return '#f472b6';
      case 'service': return '#a78bfa';
      default: return 'var(--color-accent)';
    }
  };

  return (
    <div className="product-card">
      <div className="product-img-container" style={{ backgroundColor: getCategoryColor(product.category) + '20' }}>
        <span className="product-badge" style={{ color: getCategoryColor(product.category) }}>
          {product.category.toUpperCase()}
        </span>
        <div style={{ color: 'var(--color-text-primary)', opacity: 0.5 }}>
          <span style={{ fontSize: '3rem' }}>{product.title.charAt(0)}</span>
        </div>
      </div>
      <div className="product-content">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)} USD</span>
          <button 
            className="btn btn-primary" 
            style={{ padding: '0.5rem', borderRadius: '8px' }}
            onClick={() => addItem(product)}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
