import { useState } from 'react'
import { CATEGORY_EMOJI } from '../data/products.js'

// Shows the product photo, or an emoji placeholder if the image can't load.
export default function ProductImage({ product, className = '', style, children }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`img-frame ${className}`} style={style}>
      {failed ? (
        <div className="ph" role="img" aria-label={product.name}>{CATEGORY_EMOJI[product.category] ?? '🍩'}</div>
      ) : (
        <img src={product.image} alt={product.name} loading="lazy" onError={() => setFailed(true)} />
      )}
      {children}
    </div>
  )
}
