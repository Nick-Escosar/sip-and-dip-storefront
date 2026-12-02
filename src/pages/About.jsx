import { Container, Row, Col } from 'react-bootstrap'
import { team } from '../data/team.js'

const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('')

export default function About() {
  return (
    <>
      <header className="page-header">
        <Container style={{ maxWidth: 820 }}>
          <span className="pill pill-cherry mb-3">★ The Sip &amp; Dip Story</span>
          <h1>Our Classic Donuts &amp; Caffeine Obsession</h1>
          <p className="text-muted-brand fs-5 mb-0">
Rooted in our humble Iloilo beginnings, we brought together the familiar warmth and classic chrome counters of an old-school soda fountain with local Philippine single-origin coffees and patiently fermented French pastries.
          </p>
        </Container>
      </header>

      <Container className="py-5">
        {/* STORY */}
        <Row className="g-5 align-items-center mb-5">
          <Col lg={7}>
            <span className="eyebrow text-mint-text">What Inspired Us</span>
            <h2 className="mt-1 mb-3">Tired of sterile gray cafes and dry supermarket donuts? So were we.</h2>
            <p className="text-muted-brand">
Sip &amp; Dip started as a tiny coffee shop in Iloilo City, with just a few tables, one espresso machine,
               and a handful of regulars. We served good coffee and that was about it. But every time we passed a
  window full of classic donuts, the same thought came back: coffee tastes better with a warm, freshly
  glazed donut next to it.
            </p>
            <p className="text-muted-brand">
              Inspired by the old-school diner donuts we grew up loving, we began experimenting in our own kitchen.
  Our first batches were lumpy and a little burnt, but our friends ate every one. Over time we got the
  dough soft, the glaze shiny, and the coffee strong. Today Sip &amp; Dip is still a small Iloilo shop at
  heart, where everyone gets a warm hello and a fresh donut.
            </p>
            <Row className="g-3 pt-3 border-top border-amber">
              <Col xs={4}><div className="h3 mb-0 text-cherry">18 Hrs</div><div className="small text-muted-brand">Brioche Slow Rise</div></Col>
              <Col xs={4}><div className="h3 mb-0 text-mint-dark">1,400+</div><div className="small text-muted-brand">Rings Glazed Daily</div></Col>
              <Col xs={4}><div className="h3 mb-0">100%</div><div className="small text-muted-brand">Fair Farm Trade</div></Col>
            </Row>
          </Col>
          <Col lg={5}>
            <div className="promo text-center py-5">
              <div style={{ fontSize: '4rem' }}>☕🍩</div>
              <h3 className="text-white mt-2">The 20-Minute Rule</h3>
              <p className="mb-0 opacity-75">Warm batches, fresh off the glaze rack, all day long.</p>
            </div>
          </Col>
        </Row>

        {/* OWNERS / GROUP MEMBERS */}
        <div className="pt-4 border-top border-amber">
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 560 }}>
            <span className="eyebrow text-cherry">The Crew Behind The Counter</span>
            <h2 className="mt-1">Meet The Owners</h2>
            <p className="small text-muted-brand">Passionate bakers, roasters, and diner enthusiasts dedicated to high-wattage morning energy.</p>
          </div>
          <Row className="g-4">
            {team.map((m) => (
              <Col md={4} key={m.name}>
                <div className="team-card">
                  <div className={`avatar ${m.color}`}>{initials(m.name)}</div>
                  <h3 className="h5 mb-0">{m.name}</h3>
                  <div className="small fw-bold text-uppercase text-cherry mb-3">{m.role}</div>
                  <p className="small text-muted-brand mb-0">{m.bio}</p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </>
  )
}
