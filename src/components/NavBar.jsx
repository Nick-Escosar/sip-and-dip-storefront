import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Navbar, Nav, Container } from 'react-bootstrap'

export default function NavBar() {
  const [expanded, setExpanded] = useState(false)
  const close = () => setExpanded(false)

  return (
    <Navbar expand="md" sticky="top" className="site-nav py-2" expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={close} className="brand-logo p-0 m-0">
          <span className="brand-icon"><i className="bi bi-lightning-charge-fill"></i></span>
          <span>
            <span className="brand-word">
              <span className="text-cherry">SIP</span>
              <span>&amp;</span>
              <span className="text-mint-dark">DIP</span>
            </span>
            <span className="brand-sub">Coffee &amp; Glaze Co.</span>
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" className="border-0" />

        <Navbar.Collapse id="main-nav">
          <Nav className="mx-auto gap-md-1 py-2 py-md-0">
            <Nav.Link as={NavLink} to="/" end onClick={close}>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/shop" onClick={close}>Shop</Nav.Link>
            <Nav.Link as={NavLink} to="/about" onClick={close}>About</Nav.Link>
            <Nav.Link as={NavLink} to="/contact" onClick={close}>Contact Us</Nav.Link>
          </Nav>
          <Link to="/shop" onClick={close} className="btn btn-cherry btn-sm d-inline-flex align-items-center gap-2">
            <i className="bi bi-bag-heart-fill"></i> Order Ahead
          </Link>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
