import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../redux/cartSlice';
import axios from '../utils/axios';

const Checkout = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal >= 2500 ? 0 : 200;
  const total = subtotal + shipping;

  const placeOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderItems = items.map(item => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity
      }));

      const { data } = await axios.post('/orders', {
        items: orderItems,
        shippingAddress: { address, city, phone },
        totalPrice: total
      });

      await axios.put(`/payments/${data._id}/cod`);
      dispatch(clearCart());
      navigate('/myorders');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-sm uppercase tracking-[0.3em] font-semibold text-black">
            Checkout
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Shipping Form */}
          <div className="bg-white border border-gray-200 p-8">
            <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-black mb-6">
              Shipping Information
            </h2>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-500 text-sm p-3 mb-6">
                {error}
              </div>
            )}

            <form onSubmit={placeOrder} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Full Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  placeholder="Street address, house number"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  placeholder="Lahore, Karachi, Islamabad..."
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  placeholder="03XX-XXXXXXX"
                  required
                />
              </div>

              {/* COD Notice */}
              <div className="bg-gray-50 border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <span className="text-lg">💵</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-black">
                      Cash on Delivery
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Pay when your order arrives at your doorstep
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-4 text-xs uppercase tracking-widest hover:bg-gray-800 transition disabled:bg-gray-300"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white border border-gray-200 p-8">
              <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-black mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 divide-y divide-gray-100">
                {items.map(item => (
                  <div key={item._id} className="flex gap-4 pt-4 first:pt-0">
                    <div className="w-16 h-20 bg-gray-50 overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-black">{item.name}</p>
                      <p className="text-xs text-gray-400 mt-1">Qty: {item.quantity}</p>
                      <p className="text-sm text-black mt-1">
                        Rs. {(item.price * item.quantity)?.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 mt-6 pt-6 space-y-3 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `Rs. ${shipping}`}</span>
                </div>
                <div className="flex justify-between font-semibold text-black text-base pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span>Rs. {total?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;