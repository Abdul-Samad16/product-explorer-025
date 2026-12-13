import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'

function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold">
        Product Explorer
      </Link>

      <Link to="/cart" className="flex items-center gap-2">
        <span>Cart</span>
        <span className="bg-blue-600 text-white text-sm font-semibold rounded-full px-2 py-0.5">
          {totalItems}
        </span>
      </Link>
    </nav>
  )
}

export default Navbar