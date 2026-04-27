import React, { useEffect, useState } from 'react';
import axios from '../../utils/axios';

const statusStyles = {
  pending: 'bg-yellow-50 text-yellow-600 border-yellow-200',
  processing: 'bg-blue-50 text-blue-600 border-blue-200',
  shipped: 'bg-purple-50 text-purple-600 border-purple-200',
  delivered: 'bg-green-50 text-green-600 border-green-200',
  cancelled: 'bg-red-50 text-red-400 border-red-200',
};

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/orders');
      setOrders(data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  const filtered = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse w-full max-w-5xl px-6 space-y-3">
        {[1,2,3].map(i => <div key={i} className="bg-gray-100 h-32"></div>)}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-1">
            Admin Panel
          </p>
          <h1 className="text-2xl font-bold text-black">Manage Orders</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-0 border-b border-gray-200 mb-8 overflow-x-auto">
          {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-3 text-xs uppercase tracking-widest whitespace-nowrap border-b-2 transition ${
                filter === tab
                  ? 'border-black text-black font-medium'
                  : 'border-transparent text-gray-400 hover:text-black'
              }`}
            >
              {tab} {tab === 'all' ? `(${orders.length})` : `(${orders.filter(o => o.status === tab).length})`}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center">
            <p className="text-xs uppercase tracking-widest text-gray-400">
              No {filter === 'all' ? '' : filter} orders found
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(order => (
              <div key={order._id} className="bg-white border border-gray-200">

                {/* Order Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">
                        Order ID
                      </p>
                      <p className="font-mono text-xs text-black font-medium">
                        #{order._id?.slice(-10).toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">
                        Customer
                      </p>
                      <p className="text-xs text-black font-medium">
                        {order.user?.name || 'N/A'}
                      </p>
                      <p className="text-xs text-gray-400">
                        {order.user?.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">
                        Date
                      </p>
                      <p className="text-xs text-black">
                        {new Date(order.createdAt).toLocaleDateString('en-PK', {
                          year: 'numeric', month: 'short', day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`text-xs uppercase tracking-widest px-3 py-1 border ${statusStyles[order.status]}`}>
                      {order.status}
                    </span>
                    {/* Status Update */}
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className="border border-gray-200 px-3 py-2 text-xs uppercase tracking-widest focus:outline-none focus:border-black transition cursor-pointer"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {/* Order Body */}
                <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-3 gap-6">

                  {/* Items */}
                  <div className="md:col-span-2 space-y-3">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex gap-3 items-center">
                        <div className="w-10 h-12 bg-gray-50 overflow-hidden flex-shrink-0">
                          <img src={item.image} alt={item.name}
                            className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 flex justify-between items-center">
                          <div>
                            <p className="text-sm text-black font-medium">{item.name}</p>
                            <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                          </div>
                          <p className="text-sm text-black">
                            Rs. {(item.price * item.quantity)?.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Shipping & Total */}
                  <div className="border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                    <div className="space-y-2 mb-4">
                      <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
                        Shipping Details
                      </p>
                      <p className="text-sm text-black">
                        {order.shippingAddress?.address}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.shippingAddress?.city}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.shippingAddress?.phone}
                      </p>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">
                        Cash on Delivery
                      </p>
                    </div>
                    <div className="border-t border-gray-100 pt-3">
                      <div className="flex justify-between items-center">
                        <p className="text-xs uppercase tracking-widest text-gray-400">Total</p>
                        <p className="text-base font-bold text-black">
                          Rs. {order.totalPrice?.toLocaleString()}
                        </p>
                      </div>
                    </div>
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

export default ManageOrders;