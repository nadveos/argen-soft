import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '../store/cartStore';

const mockProducts: Product[] = [
  {
    id: 'p1',
    title: 'Windows 11 Pro License',
    description: 'Licencia original perpetua para un PC. Activación digital instantánea.',
    price: 19.99,
    category: 'software',
    imageUrl: ''
  },
  {
    id: 'p2',
    title: 'Microsoft Office 2021',
    description: 'Suite de ofimática profesional. Licencia vitalicia para Windows.',
    price: 39.99,
    category: 'software',
    imageUrl: ''
  },
  {
    id: 'p3',
    title: 'Curso de React Avanzado',
    description: 'Aprende a construir aplicaciones modernas y escalables con React y TypeScript.',
    price: 49.99,
    category: 'course',
    imageUrl: ''
  },
  {
    id: 'p4',
    title: 'Desarrollo Web Full-Stack',
    description: 'Curso completo desde cero hasta experto. Incluye Node.js, Express y bases de datos.',
    price: 89.99,
    category: 'course',
    imageUrl: ''
  },
  {
    id: 'p5',
    title: 'Consultoría Técnica (1h)',
    description: 'Sesión 1 a 1 para resolver problemas de arquitectura o código en tu proyecto.',
    price: 120.00,
    category: 'service',
    imageUrl: ''
  },
  {
    id: 'p6',
    title: 'Auditoría SEO Básica',
    description: 'Análisis de tu sitio web y reporte con mejoras accionables.',
    price: 150.00,
    category: 'service',
    imageUrl: ''
  }
];

export const ProductGrid: React.FC = () => {
  return (
    <section id="catalogo" className="container catalog-section">
      <h2 className="section-title">Catálogo de Productos</h2>
      <div className="product-grid">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
