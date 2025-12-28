import { products } from '../data/Data';
import ProductCard from './ProductCard';

function Main() {
  return (
    <main className="main-content">
      <h2>Наши товары</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}

export default Main;
