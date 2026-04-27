import React, { useEffect, useState } from 'react';
import axios from '../utils/axios';
import { Link } from 'react-router-dom';

const statusStyles = {
  pending: 'bg-yellow-50 text-yellow-600 border-yellow-200',
  processing: 'bg-blue-50 text-blue-600 border-blue-200',
  shipped: 'bg-purple-50 text-purple-600 border-purple-200',
  delivered: 'bg-green-50 text-green-600 border-green-200',
  cancelled: 'bg-red-50 text-red-400 border-red-200',
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await axios.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.log(err);
      }
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-3xl px-6">
        {[1,2,3].map(i => (
          <div key={i} className="border border-gray-100 p-6 space-y-3">
            <div className="bg-gray-100 h-3 w-1/4"></div>
            <div className="bg-gray-100 h-3 w-1/2"></div>
            <div className="bg-gray-100 h-3 w-1/3"></div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-sm uppercase tracking-[0.3em] font-semibold text-black">
            My Orders
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-24 border border-gray-100">
            <p className="text-gray-300 text-6xl mb-4">◻</p>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-6">
              No orders yet
            </p>
            <Link to="/"
              className="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order._id} className="border border-gray-200 p-6">

                {/* Order Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                      Order ID
                    </p>
                    <p className="font-mono text-xs text-gray-600">
                      #{order._id?.slice(-10).toUpperCase()}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(order.createdAt).toLocaleDateString('en-PK', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      })}
                    </p>
                  </div>
                  <span className={`text-xs uppercase tracking-widest px-3 py-1 border ${statusStyles[order.status]}`}>
                    {order.status}
                  </span>
                </div>

                {/* Items */}
                <div className="space-y-3 mb-6">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-12 h-16 bg-gray-50 overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex justify-between items-center">
                        <div>
                          <p className="text-sm text-black font-medium">{item.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm text-black">
                          Rs. {(item.price * item.quantity)?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 pt-4 flex justify-between items-end">
                  <div className="text-xs text-gray-400 space-y-1">
                    <p>📍 {order.shippingAddress?.address}, {order.shippingAddress?.city}</p>
                    <p>📞 {order.shippingAddress?.phone}</p>
                    <p>💵 Cash on Delivery</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Total</p>
                    <p className="text-base font-semibold text-black">
                      Rs. {order.totalPrice?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;