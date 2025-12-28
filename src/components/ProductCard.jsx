function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-description">{product.description}</p>
      <div className="product-price">{product.price.toLocaleString()} ₸</div>
      <button className="add-to-cart">В корзину</button>
    </div>
  );
}

export default ProductCard;