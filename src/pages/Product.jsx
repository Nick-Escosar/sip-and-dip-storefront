import { Link, useParams } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import { getProduct, products, formatPrice } from '../data/products.js'
import ProductImage from '../components/ProductImage.jsx'
import ProductCard from '../components/ProductCard.jsx'
import NotFound from './NotFound.jsx'

export default function Product() {
  const { id } = useParams()
  const product = getProduct(id)
  if (!product) return <NotFound />

  const related = products.filter((p) => p.id !== product.id).slice(0, 3)

  return (
    <Container className="py-4 py-lg-5">
      <Link to="/shop" className="btn btn-outline-espresso btn-sm mb-4">
        <i className="bi bi-arrow-left"></i> Back to Shop
      </Link>

      <div className="detail-card">
        <Row className="g-4 g-lg-5">
          <Col md={6}>
            <ProductImage product={product} className="img-square" style={{ borderRadius: 24 }}>
              <span className="kcal-chip" style={{ bottom: 12, left: 12 }}>{product.calories}</span>
            </ProductImage>
          </Col>
          <Col md={6} className="d-flex flex-column">
            <span className="pill pill-mint align-self-start mb-2">{product.category}</span>
            <h1 className="h2 mb-2">{product.name}</h1>
            <div className="price fs-2 mb-3">{formatPrice(product.price)}</div>
            <p className="text-muted-brand">{product.description}</p>

            <h2 className="h6 text-uppercase mt-2">Highlights</h2>
            <ul className="highlight-list mb-3">
              {product.highlights.map((h) => (
                <li key={h}><i className="bi bi-check-circle-fill"></i><span>{h}</span></li>
              ))}
            </ul>
            <div className="mb-4">
              {product.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
            </div>

            {/* Layout only: does nothing when clicked (per project requirements). */}
            <button type="button" className="btn btn-cherry btn-lg mt-auto align-self-start">
              <i className="bi bi-bag-plus-fill me-2"></i> Add to Cart
            </button>
          </Col>
        </Row>
      </div>

      <section className="mt-5">
        <h2 className="h4 mb-3">You might also like</h2>
        <Row className="g-4">
          {related.map((p) => (
            <Col md={6} lg={4} key={p.id}><ProductCard product={p} /></Col>
          ))}
        </Row>
      </section>
    </Container>
  )
}
