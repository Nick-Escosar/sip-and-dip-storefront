import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { products, CATEGORIES } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Shop() {
  const [category, setCategory] = useState('ALL')
  const shown = category === 'ALL' ? products : products.filter((p) => p.category === category)

  return (
    <>
      <header className="page-header">
        <Container>
          <span className="pill pill-mint mb-3"><i className="bi bi-cup-hot-fill"></i> Soda Fountain &amp; Donut Board</span>
          <h1>The Sip &amp; Dip Shop</h1>
          <p className="text-muted-brand mx-auto" style={{ maxWidth: 520 }}>
            Crafted to spark joy. Filter our roasts, artisan hand-dipped rings, and ice-cold shakes below.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-2 pt-2">
            {['ALL', ...CATEGORIES].map((c) => (
              <button key={c} type="button" className={`cat-pill ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                {c === 'ALL' ? `ALL (${products.length})` : c}
              </button>
            ))}
          </div>
        </Container>
      </header>

      <Container className="py-5">
        <div className="d-flex justify-content-between small fw-bold text-muted-brand mb-3">
          <span>SHOWING MENU SELECTION</span>
          <span>{shown.length} Hand-Crafted {shown.length === 1 ? 'Item' : 'Items'}</span>
        </div>
        <Row className="g-4">
          {shown.map((p) => (
            <Col sm={6} lg={4} key={p.id}><ProductCard product={p} /></Col>
          ))}
        </Row>
      </Container>
    </>
  )
}
