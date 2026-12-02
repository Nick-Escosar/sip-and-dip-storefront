import { Link } from 'react-router-dom'
import { formatPrice } from '../data/products.js'
import ProductImage from './ProductImage.jsx'

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <ProductImage product={product} className="img-card">
        <span className="cat-chip">{product.category}</span>
        <span className="kcal-chip">{product.calories}</span>
      </ProductImage>
      <div className="p-3 p-lg-4 d-flex flex-column flex-grow-1">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h3 className="h6 mb-0">{product.name}</h3>
          <span className="price">{formatPrice(product.price)}</span>
        </div>
        <p className="small text-muted-brand mb-2">{product.summary}</p>
        <div className="mb-3">
          {product.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
        </div>
        <div className="d-flex gap-2 mt-auto">
          <Link to={`/product/${product.id}`} className="btn btn-outline-espresso btn-sm flex-fill">
            View Item <i className="bi bi-arrow-right"></i>
          </Link>
          {/* Layout only: does nothing when clicked (per project requirements). */}
          <button type="button" className="btn btn-cherry btn-sm flex-fill">
            <i className="bi bi-bag-plus-fill me-1"></i> Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
