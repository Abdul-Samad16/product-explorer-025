import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'

function Cart() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } =
    useCart()

  if (cart.length === 0) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link
  to="/"
  className="inline-block bg-blue-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition"
>
  Continue shopping
</Link>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center gap-4 border rounded-lg p-4"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-24 h-24 object-contain"
            />

            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-gray-600">${item.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 border rounded-lg hover:bg-gray-100"
              >
                -
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 border rounded-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <p className="w-24 text-center font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t pt-4 flex justify-between items-center">
        <p className="text-lg">Total items: {totalItems}</p>
        <p className="text-2xl font-bold">Total: ${totalPrice.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default Cart