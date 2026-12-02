import { Link } from 'react-router-dom'
import { Container } from 'react-bootstrap'

export default function NotFound() {
  return (
    <Container className="py-5 text-center">
      <div style={{ fontSize: '4rem' }}>🍩</div>
      <h1 className="mt-2">Oops, that page got eaten!</h1>
      <p className="text-muted-brand">We couldn't find what you were looking for.</p>
      <Link to="/shop" className="btn btn-cherry">Back to Shop</Link>
    </Container>
  )
}
