import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import useCart from '../hooks/useCart'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        if (!res.ok) throw new Error('Product not found')
        const data = await res.json()
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) {
    return <p className="p-6 text-center text-gray-600">Loading product...</p>
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600 mb-4">Error: {error}</p>
        <Link
  to="/"
  className="inline-block border border-gray-300 rounded-lg px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 transition"
>
  Back to products
</Link>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Link
  to="/"
  className="inline-block border border-gray-300 rounded-lg px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 transition"
>
  ← Back to products
</Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full max-h-96 object-contain border rounded-lg"
        />

        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-gray-500 capitalize mt-1">{product.category}</p>
          {product.brand && (
            <p className="text-gray-500 mt-1">Brand: {product.brand}</p>
          )}
          <p className="text-2xl font-semibold mt-4">${product.price}</p>
          <p className="mt-2">Rating: {product.rating} / 5</p>
          <p className="mt-1">In stock: {product.stock}</p>
          <p className="mt-4 text-gray-700">{product.description}</p>
          <button
  onClick={() => addToCart(product)}
  className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
>
  Add to Cart
</button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail