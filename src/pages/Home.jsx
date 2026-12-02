import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import { products, getProduct, formatPrice } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductImage from '../components/ProductImage.jsx'

const values = [
  { icon: 'bi-fire', bg: 'var(--cream)', color: 'var(--cherry)', title: 'Small-Batch Roasted Beans',
    text: 'Directly traded Arabica roasted twice a week in small 5kg drums to highlight caramel butter and cacao flavor notes with zero acidic bitterness.' },
  { icon: 'bi-balloon-heart-fill', bg: 'var(--mint-soft)', color: 'var(--mint-dark)', title: 'Hand-Dipped Every Morning',
    text: 'Our 18-hour fermented French brioche dough is rolled, fried golden, and hand-dipped hot into small-batch fruit purée, dark ganache, and matcha glazes.' },
  { icon: 'bi-cup-straw', bg: 'var(--cherry-soft)', color: 'var(--cherry)', title: 'Fast Counter & Drive-Thru',
    text: 'No endless waiting. Order on your phone and collect your warm, iced bundle in under 3 minutes at our retro curbside hatch or neon counter.' },
]

export default function Home() {
  const star = getProduct('prod-2')
  const cola = getProduct('prod-1')
  const featured = products.filter((p) => p.featured)

  return (
    <>
      {/* HERO + CALL TO ACTION */}
      <section className="hero">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={7}>
              <span className="pill pill-cherry mb-3"><i className="bi bi-stars"></i> 1950s Diner Soul • Third-Wave Roast</span>
              <h1 className="mb-3">
                Fresh Glaze &amp; <span className="wavy">Bold Brews</span>, Made Daily.
              </h1>
              <p className="fs-5 text-muted-brand mb-4" style={{ maxWidth: 560 }}>
                Step up to the counter for ice-cold nitro cascara brews, silky double-ristretto lattes, and cloud-soft
                brioche donuts glazed warm every 20 minutes right here in Iloilo City.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-4">
                <Link to="/shop" className="btn btn-cherry btn-lg">Order Counter Favorites <i className="bi bi-arrow-right ms-1"></i></Link>
                <Link to="/shop" className="btn btn-outline-espresso btn-lg">Explore Menu</Link>
              </div>
              <Row className="g-3 pt-3 border-top border-amber">
                <Col xs={4}>
                  <Link to={`/product/${star.id}`} className="stat-card">
                    <div className="num text-cherry">6:00 AM</div><div className="lbl">Hot Glaze Drops</div>
                  </Link>
                </Col>
                <Col xs={4}>
                  <Link to="/shop" className="stat-card">
                    <div className="num text-mint-dark">100%</div><div className="lbl">Arabica Single Origin</div>
                  </Link>
                </Col>
                <Col xs={4}>
                  <Link to="/contact" className="stat-card">
                    <div className="num">3 Min</div><div className="lbl">Express Speed</div>
                  </Link>
                </Col>
              </Row>
            </Col>

            {/* FEATURED PRODUCT */}
            <Col lg={5}>
              <div className="showcase">
                <span className="showcase-badge">★ Counter Star</span>
                <ProductImage product={star} className="img-square mb-3">
                  <span className="kcal-chip" style={{ bottom: 12, left: 12 }}>{star.calories} • Hand Dipped</span>
                </ProductImage>
                <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
                  <div>
                    <h3 className="h5 mb-1">{star.name}</h3>
                    <p className="small text-muted-brand mb-0">{star.summary}</p>
                  </div>
                  <div className="price fs-4">{formatPrice(star.price)}</div>
                </div>
                <div className="pt-3 border-top border-amber d-flex justify-content-between align-items-center gap-2" style={{ borderTopStyle: 'dashed' }}>
                  <Link to={`/product/${star.id}`} className="btn-link-brand">View Product Details <i className="bi bi-arrow-right"></i></Link>
                  <Link to={`/product/${star.id}`} className="btn btn-mint btn-sm">Taste It • {formatPrice(star.price)}</Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* VALUE CARDS */}
      <Container className="py-5 my-lg-3">
        <Row className="g-4">
          {values.map((v) => (
            <Col md={4} key={v.title}>
              <div className="value-card">
                <div className="value-icon" style={{ background: v.bg, color: v.color }}><i className={`bi ${v.icon}`}></i></div>
                <h3 className="h5 mb-2">{v.title}</h3>
                <p className="small text-muted-brand mb-0">{v.text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* FEATURED PRODUCTS */}
      <section className="bg-cream py-5 border-top border-bottom border-amber">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2">
            <div>
              <span className="eyebrow text-cherry">★ Staff Picks</span>
              <h2 className="mt-1 mb-0">Featured Counter Favorites</h2>
            </div>
            <Link to="/shop" className="fw-bold text-cherry text-decoration-none font-display">
              View All {products.length} Items On The Board <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
          <Row className="g-4">
            {featured.map((p) => (
              <Col md={6} lg={4} key={p.id}><ProductCard product={p} /></Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* PROMO BANNER */}
      <Container className="py-5">
        <div className="promo">
          <div style={{ maxWidth: 640 }}>
            <span className="pill bg-info-subtle mb-3" style={{ background: 'var(--mint)', color: 'var(--espresso-dark)' }}>Limited Diner Drop</span>
            <h2 className="text-white display-6 mb-3">1950s Cherry Cola Cold Brew Float</h2>
            <p className="text-light opacity-75 mb-4">
              Slow-steeped 20-hour Ethiopian cold brew blended with authentic retro cherry syrup, spritzed soda fizz, and
              crowned with a scoop of churned Madagascar vanilla bean gelato.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-3">
              <Link to={`/product/${cola.id}`} className="btn btn-cherry">Taste Cherry Cola Brew • {formatPrice(cola.price)}</Link>
              <span className="small text-mint fw-semibold text-uppercase"><i className="bi bi-fire"></i> Served in chilled vintage diner glassware</span>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
