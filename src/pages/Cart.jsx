import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice';
import { useNavigate, Link } from 'react-router-dom';

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const checkoutHandler = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  if (items.length === 0) return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <p className="text-gray-200 text-8xl mb-6">◻</p>
      <h2 className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-2">
        Your Cart is Empty
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Looks like you haven't added anything yet.
      </p>
      <Link to="/"
        className="bg-black text-white px-10 py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
        Continue Shopping
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-sm uppercase tracking-[0.3em] font-semibold text-black">
            Shopping Cart ({items.length})
          </h1>
          <button
            onClick={() => dispatch(clearCart())}
            className="text-xs text-gray-400 uppercase tracking-widest hover:text-black underline transition"
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-0 divide-y divide-gray-100">
            {items.map(item => (
              <div key={item._id} className="flex gap-6 py-6">

                {/* Image */}
                <Link to={`/product/${item._id}`}>
                  <div className="w-24 h-32 bg-gray-50 overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                      {item.category}
                    </p>
                    <Link to={`/product/${item._id}`}>
                      <h3 className="text-sm font-medium text-black hover:text-gray-600 transition">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">
                      Rs. {item.price?.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity */}
                    <div className="flex items-center border border-gray-200">
                      <button
                        onClick={() => {
                          if (item.quantity === 1) {
                            dispatch(removeFromCart(item._id));
                          } else {
                            dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }));
                          }
                        }}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-50 transition text-sm"
                      >
                        −
                      </button>
                      <span className="w-10 text-center text-sm text-black">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-50 transition text-sm"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <p className="text-sm font-semibold text-black">
                        Rs. {(item.price * item.quantity)?.toLocaleString()}
                      </p>
                      <button
                        onClick={() => dispatch(removeFromCart(item._id))}
                        className="text-gray-300 hover:text-black transition text-lg"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="border border-gray-200 p-6 sticky top-24">
              <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-black mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>Rs. {total?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className={total >= 2500 ? 'text-black' : 'text-gray-500'}>
                    {total >= 2500 ? 'Free' : 'Rs. 200'}
                  </span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Payment</span>
                  <span>Cash on Delivery</span>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between font-semibold text-black text-base">
                    <span>Total</span>
                    <span>Rs. {(total >= 2500 ? total : total + 200)?.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {total < 2500 && (
                <p className="text-xs text-gray-400 mt-4">
                  Add Rs. {(2500 - total)?.toLocaleString()} more for free delivery
                </p>
              )}

              <button
                onClick={checkoutHandler}
                className="w-full bg-black text-white py-4 text-xs uppercase tracking-widest hover:bg-gray-800 transition mt-6"
              >
                Proceed to Checkout
              </button>

              <Link to="/"
                className="block text-center text-xs text-gray-400 uppercase tracking-widest mt-4 hover:text-black underline transition">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;