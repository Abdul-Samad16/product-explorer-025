import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  function handleAdd(e) {
    e.preventDefault()
    addToCart(product)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="block border rounded-lg p-4 shadow-sm hover:shadow-md transition"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-40 object-contain"
      />
      <h2 className="font-semibold mt-2">{product.title}</h2>
      <p className="text-gray-600">${product.price}</p>
      <button
        onClick={handleAdd}
        className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </Link>
  )
}

export default ProductCard