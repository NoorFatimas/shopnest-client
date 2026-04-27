import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../utils/axios';

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          axios.get('/orders'),
          axios.get('/products')
        ]);
        setOrders(ordersRes.data);
        setProducts(productsRes.data);
      } catch (err) {
        console.log(err);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length;

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-5xl px-6">
        <div className="grid grid-cols-4 gap-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="bg-gray-100 h-24"></div>
          ))}
        </div>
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
          <h1 className="text-2xl font-bold text-black">Dashboard</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Revenue', value: `Rs. ${totalRevenue?.toLocaleString()}`, border: 'border-black' },
            { label: 'Total Orders', value: orders.length, border: 'border-gray-300' },
            { label: 'Pending Orders', value: pendingOrders, border: 'border-yellow-400' },
            { label: 'Total Products', value: products.length, border: 'border-gray-300' },
          ].map((stat, i) => (
            <div key={i} className={`bg-white border-t-2 ${stat.border} p-6`}>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
                {stat.label}
              </p>
              <p className="text-2xl font-bold text-black">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <Link to="/admin/products"
            className="bg-black text-white p-8 hover:bg-gray-800 transition group">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3 group-hover:text-gray-300">
              Manage
            </p>
            <h2 className="text-xl font-bold mb-1">Products</h2>
            <p className="text-gray-400 text-sm">
              Add, edit or remove products from your store
            </p>
            <p className="text-xs text-gray-500 mt-4 uppercase tracking-widest">
              {products.length} products →
            </p>
          </Link>
          <Link to="/admin/orders"
            className="bg-white border border-gray-200 p-8 hover:border-black transition group">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3">
              Manage
            </p>
            <h2 className="text-xl font-bold mb-1 text-black">Orders</h2>
            <p className="text-gray-400 text-sm">
              View and update order statuses
            </p>
            <p className="text-xs text-gray-500 mt-4 uppercase tracking-widest">
              {pendingOrders} pending · {deliveredOrders} delivered →
            </p>
          </Link>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-black">
              Recent Orders
            </h2>
            <Link to="/admin/orders"
              className="text-xs text-gray-400 uppercase tracking-widest hover:text-black underline">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-100">
                <tr className="text-left">
                  {['Order ID', 'Customer', 'City', 'Total', 'Status'].map(h => (
                    <th key={h} className="px-6 py-3 text-xs uppercase tracking-widest text-gray-400 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.slice(0, 6).map(order => (
                  <tr key={order._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">
                      #{order._id?.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-6 py-4 text-sm text-black">
                      {order.user?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {order.shippingAddress?.city}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-black">
                      Rs. {order.totalPrice?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs uppercase tracking-widest px-2 py-1 border ${
                        order.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' :
                        order.status === 'delivered' ? 'bg-green-50 text-green-600 border-green-200' :
                        order.status === 'shipped' ? 'bg-purple-50 text-purple-600 border-purple-200' :
                        'bg-blue-50 text-blue-600 border-blue-200'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;