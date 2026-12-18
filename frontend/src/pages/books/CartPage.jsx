import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from '../../redux/features/cart/cartSlice';
import getImgUrl from '../../utils/getImgUrl';

const CartPage = () => {
    const cartItems = useSelector(state => state.cart.cartItems);
    const dispatch = useDispatch()

    const totalPrice = cartItems
      .reduce((acc, item) => acc + item.newPrice * (item.quantity || 1), 0)
      .toFixed(2);

    const handleRemoveFromCart = (product) => {
        dispatch(removeFromCart(product))
    }

    const handleClearCart = () => {
        dispatch(clearCart())
    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-amber-100 p-6">
    <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Shopping Cart</h2>
          <button
            onClick={handleClearCart}
            className="py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 transform hover:scale-105"
          >
            Clear Cart
          </button>
        </div>

        <div>
          {cartItems.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {cartItems.map((product) => (
                <li key={product?._id} className="flex py-6">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
                    <img
                      alt={product.title}
                      src={`${getImgUrl(product?.coverImage)}`}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div>
                      <div className="flex flex-wrap justify-between text-lg font-medium text-gray-800">
                        <h3>
                          <Link to="/" className="hover:text-blue-600 transition-colors duration-200">{product?.title}</Link>
                        </h3>
                        <p>${product?.newPrice}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500"><strong>Category:</strong> {product.category || 'General'}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => dispatch(decreaseQuantity(product._id))}
                          className="h-8 w-8 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100"
                          aria-label={`Decrease ${product.title} quantity`}
                        >
                          -
                        </button>
                        <span className="min-w-6 text-center font-semibold">{product.quantity || 1}</span>
                        <button
                          type="button"
                          onClick={() => dispatch(increaseQuantity(product._id))}
                          className="h-8 w-8 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100"
                          aria-label={`Increase ${product.title} quantity`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(product)}
                        className="font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500">No products found!</p>
          )}
        </div>
      </div>

      <div className="border-t border-gray-200 p-6">
        <div className="flex justify-between text-lg font-medium text-gray-800">
          <p>Subtotal</p>
          <p>${totalPrice}</p>
        </div>
        <p className="mt-1 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
        <div className="mt-6">
          <Link
            to="/checkout"
            className="block text-center bg-gradient-to-r from-blue-600 to-blue-800 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-900 transition-all duration-200 transform hover:scale-105"
          >
            Checkout
          </Link>
        </div>
        <div className="mt-6 flex justify-center text-sm text-gray-500">
          <Link to="/" className="flex items-center">
            or
            <button className="ml-1 font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200">
              Continue Shopping
              <span aria-hidden="true"> &rarr;</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
    </div>
  )
}

export default CartPage