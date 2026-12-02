import { useState } from 'react'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'

const empty = { name: '', email: '', phone: '', topic: 'catering', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => {
    e.preventDefault()
    // No backend: this only simulates sending.
    setSent(true)
    setForm(empty)
  }

  return (
    <>
      <header className="page-header">
        <Container>
          <span className="pill pill-cherry mb-3"><i className="bi bi-geo-alt-fill"></i> Flagship Diner &amp; Drive-Thru</span>
          <h1>Come Say Hello!</h1>
          <p className="text-muted-brand mx-auto mb-0" style={{ maxWidth: 520 }}>
            Swing by for express morning pickup or reserve bulk boxes for your next office celebration.
          </p>
        </Container>
      </header>

      <Container className="py-5">
        <Row className="g-4 align-items-start">
          <Col lg={5}>
            <div className="info-card">
              <div className="d-flex align-items-center gap-3 mb-4">
                <span className="brand-icon"><i className="bi bi-shop"></i></span>
                <div>
                  <h2 className="h5 text-white mb-0">BGC High Street Diner</h2>
                  <small className="text-mint fw-semibold text-uppercase">Flagship Counter &amp; Express Lane</small>
                </div>
              </div>
              <div className="d-grid gap-3 small">
                <div className="d-flex gap-3">
                  <i className="bi bi-geo-alt text-cherry fs-5"></i>
                  <div><strong>Address</strong>Unit 3, Calle Real Corner Bldg., 28 Jalandoni St. cor. General Luna St., City Proper, Iloilo City 5000</div>
                </div>
                <div className="d-flex gap-3">
                  <i className="bi bi-clock text-mint fs-5"></i>
                  <div>
                    <strong>Hours of Operation</strong>
                    <div>Drive-Thru Window: 6:00 AM – 10:00 PM Daily</div>
                    <div>Diner &amp; Patio Lounge: 7:00 AM – 9:00 PM</div>
                  </div>
                </div>
                <div className="d-flex gap-3">
                  <i className="bi bi-telephone text-cherry fs-5"></i>
                  <div>
                    <strong>Hotline &amp; Bulk Orders</strong>
                    <div>+63 (2) 8840-3477</div>
                    <div>orders@sipanddip.ph</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 rounded-4 small d-flex gap-3 align-items-center" style={{ background: 'var(--espresso-light)' }}>
                <span className="fs-4">🚗</span>
                <span>10 designated 15-minute curbside pickup slots available right at the diner storefront.</span>
              </div>
            </div>
          </Col>

          <Col lg={7}>
            <div className="form-card">
              <h2 className="h4 mb-1">Drop Us A Line</h2>
              <p className="small text-muted-brand mb-4">
                Have an event catering request, feedback, or a glaze idea? Our counter team replies in 2 hours.
              </p>

              {sent && (
                <Alert variant="success" dismissible onClose={() => setSent(false)}>
                  <i className="bi bi-check-circle-fill me-2"></i>Thanks! Your note has been sent to the counter.
                </Alert>
              )}

              <Form onSubmit={onSubmit}>
                <Row className="g-3">
                  <Col sm={6}>
                    <Form.Group controlId="name">
                      <Form.Label>Your Name *</Form.Label>
                      <Form.Control name="name" value={form.name} onChange={onChange} placeholder="e.g. Harry Villa" required />
                    </Form.Group>
                  </Col>
                  <Col sm={6}>
                    <Form.Group controlId="email">
                      <Form.Label>Email Address *</Form.Label>
                      <Form.Control type="email" name="email" value={form.email} onChange={onChange} placeholder="hvilla@gmail.com" required />
                    </Form.Group>
                  </Col>
                  <Col sm={6}>
                    <Form.Group controlId="phone">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="+63 917 123 4567" />
                    </Form.Group>
                  </Col>
                  <Col sm={6}>
                    <Form.Group controlId="topic">
                      <Form.Label>Topic</Form.Label>
                      <Form.Select name="topic" value={form.topic} onChange={onChange}>
                        <option value="catering">Office Catering / Bulk Box</option>
                        <option value="curbside">Curbside Pickup Question</option>
                        <option value="flavor">Flavor Suggestion</option>
                        <option value="franchise">Franchise Inquiries</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group controlId="message">
                      <Form.Label>Your Message *</Form.Label>
                      <Form.Control as="textarea" rows={4} name="message" value={form.message} onChange={onChange}
                        placeholder="Tell us what you need, date of pickup, or your question..." required />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Button type="submit" className="btn-cherry w-100 py-2" variant="cherry">
                      Send Note to Counter <i className="bi bi-send-fill ms-1"></i>
                    </Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  )
}
