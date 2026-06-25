import React, { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

interface NavbarProps {
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container nav-container">
        <div style={{ color: 'var(--color-text-primary)' }}>
          <h2>Argentina Soft</h2>
        </div>

        <div className="desktop-links">
          <a href="#software" className="nav-link">Software</a>
          <a href="#cursos" className="nav-link">Cursos</a>
          <a href="#servicios" className="nav-link">Servicios</a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="cart-btn" onClick={onOpenCart} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
            <ShoppingCart size={24} />
            {itemCount > 0 && (
              <span className="cart-badge">{itemCount}</span>
            )}
          </button>
          
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ color: 'var(--color-text-primary)', background: 'transparent', border: 'none', cursor: 'pointer', display: 'block' }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <a href="#software" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Software</a>
          <a href="#cursos" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Cursos</a>
          <a href="#servicios" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Servicios</a>
        </div>
      )}
    </nav>
  );
};
