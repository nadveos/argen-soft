import React, { useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

interface CartModalProps {
  onClose: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({ onClose }) => {
  const { items, removeItem, getCartTotal } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('usdt');
  const total = getCartTotal();

  const handleCheckout = () => {
    const phoneNumber = "5491100000000"; // Reemplazar con el número real
    
    let message = "Hola Argentina Soft, quiero hacer el siguiente pedido:\n\n";
    items.forEach(item => {
      message += `- ${item.quantity}x ${item.product.title} ($${item.product.price.toFixed(2)})\n`;
    });
    
    message += `\n*Total:* $${total.toFixed(2)} USD\n`;
    
    const methodNames: Record<string, string> = {
      'usdt': 'USDT (Binance Pay)',
      'transferencia': 'Transferencia Bancaria',
      'western_union': 'Western Union'
    };
    
    message += `*Método de pago seleccionado:* ${methodNames[paymentMethod]}\n\n`;
    message += `Por favor indíquenme los pasos a seguir. ¡Gracias!`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <div className="cart-header">
          <h2>Tu Carrito</h2>
          <button onClick={onClose} style={{ color: 'var(--color-text-secondary)', padding: '0.5rem', border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-content">
          {items.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginTop: '2rem' }}>Tu carrito está vacío.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {items.map((item) => (
                <div key={item.product.id} className="cart-item">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <h4 style={{ margin: 0 }}>{item.product.title}</h4>
                    <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                      {item.quantity} x ${item.product.price.toFixed(2)}
                    </span>
                  </div>
                  <button 
                    onClick={() => removeItem(item.product.id)}
                    style={{ color: '#ef4444', padding: '0.5rem', border: 'none', background: 'transparent', cursor: 'pointer' }}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
              <span>Total:</span>
              <span style={{ color: 'var(--color-accent)' }}>${total.toFixed(2)} USD</span>
            </div>
            
            <div style={{ backgroundColor: 'var(--color-surface)', padding: '1rem', borderRadius: 'var(--border-radius)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Selecciona tu medio de pago:
              </label>
              <select 
                className="payment-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="usdt">USDT (Binance Pay) - Sin comisión</option>
                <option value="transferencia">Transferencia Bancaria (Argentina)</option>
                <option value="western_union">Western Union (Internacional)</option>
              </select>
            </div>

            <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
              Confirmar Pedido por WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
