import { Link } from 'react-router-dom'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'

export default function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <Container className="pt-5 pb-4">
        <Row className="g-4">
          <Col lg={4}>
            <div className="brand-word mb-2 text-white">
              <span className="text-cherry">SIP</span>&amp;<span className="text-mint">DIP</span>
            </div>
            <p className="mb-3">
              A high-voltage 1950s counter revival. Small-batch craft roasts, velvety espresso whips, and hot brioche
              donuts glazed warm every single morning in Iloilo City.
            </p>
            <div className="d-flex gap-3 fs-5">
              <a href="#" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="#" aria-label="TikTok"><i className="bi bi-tiktok"></i></a>
              <a href="#" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
            </div>
          </Col>
          <Col sm={6} lg={2}>
            <h6 className="text-cherry fw-bold">Quick Links</h6>
            <ul className="list-unstyled d-grid gap-2">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </Col>
          <Col sm={6} lg={3}>
            <h6 className="text-mint fw-bold">Diner Hours</h6>
            <p className="mb-1"><strong className="text-white">Drive-Thru:</strong> 6AM – 10PM</p>
            <p className="mb-1"><strong className="text-white">Counter:</strong> 7AM – 9PM</p>
            <p className="text-secondary">Iloilo City</p>
          </Col>
          <Col lg={3}>
            <h6 className="text-cherry fw-bold">The Glaze Dispatch</h6>
            <p>Subscribe for secret Friday flavor drops and VIP donut voucher perks.</p>
            <Form className="d-flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Form.Control type="email" placeholder="Enter your email" aria-label="Email" />
              <Button type="submit" variant="cherry" className="btn-cherry btn-sm">Join</Button>
            </Form>
          </Col>
        </Row>
      </Container>
      <div className="footer-bottom">
        <Container className="py-3 d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>© {new Date().getFullYear()} Sip &amp; Dip Coffee &amp; Glaze Co. All rights reserved.</span>
          <span>Craft Coffee &amp; Artisan Glaze • ⚡ Fresh in Iloilo City</span>
        </Container>
      </div>
    </footer>
  )
}
