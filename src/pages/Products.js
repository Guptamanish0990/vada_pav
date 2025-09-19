import React from 'react';
import ProductList from '../components/product/ProductList';
import { streetFoods } from '../services/productService';
import './products.css';

export default function Products() {
  return (
    <div className="products-page">
      <div className="products-container">
        <div className="products-header">
          <h1>Mumbai Street Food Menu</h1>
          <p>असली मुंबई का स्वाद - Authentic flavors of Mumbai</p>
        </div>
        <ProductList items={streetFoods} className="product-list" />
      </div>
    </div>
  );
}
