import { useState } from 'react';
import { Navbar } from './components/Navbar';
// import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { CartModal } from './components/CartModal';
import './app-responsive.css';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="main-layout">
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      <main style={{ flexGrow: 1 }}>
        {/* <Hero /> */}
        <ProductGrid />
      </main>

      {/* Footer */}
      <footer className="main-footer">
        <div className="container footer-container">
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Argentina Soft</h3>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Calidad y confianza en productos digitales.
            </p>
          </div>
          <div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              &copy; {new Date().getFullYear()} Argentina Soft. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
    </div>
  );
}

export default App;
