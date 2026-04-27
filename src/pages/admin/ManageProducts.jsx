import React, { useEffect, useState } from 'react';
import axios from '../../utils/axios';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [msg, setMsg] = useState('');
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');

  const [form, setForm] = useState({
    name: '', description: '', price: '',
    category: '', image: '', stock: ''
  });

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('/products');
      setProducts(data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const openAdd = () => {
    setEditProduct(null);
    setForm({ name: '', description: '', price: '', category: '', image: '', stock: '' });
    setImagePreview('');
    setMsg('');
    setShowForm(true);
  };

  const openEdit = (product) => {
    setEditProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock
    });
    setImagePreview(product.image);
    setMsg('');
    setShowForm(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const { data } = await axios.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setForm(prev => ({ ...prev, image: data.imageUrl }));
      setImagePreview(data.imageUrl);
    } catch (err) {
      setMsg('Image upload failed!');
    }
    setUploading(false);
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (!form.image) {
      setMsg('Please upload an image!');
      return;
    }
    try {
      if (editProduct) {
        await axios.put(`/products/${editProduct._id}`, form);
        setMsg('Product updated successfully!');
      } else {
        await axios.post('/products', form);
        setMsg('Product added successfully!');
      }
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error!');
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`/products/${id}`);
        fetchProducts();
      } catch (err) {
        console.log(err);
      }
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse w-full max-w-5xl px-6 space-y-3">
        {[1,2,3,4].map(i => <div key={i} className="bg-gray-100 h-12"></div>)}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-1">Admin Panel</p>
            <h1 className="text-2xl font-bold text-black">Manage Products</h1>
          </div>
          <button onClick={openAdd}
            className="bg-black text-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
            + Add Product
          </button>
        </div>

        {msg && !showForm && (
          <div className="bg-green-50 border border-green-200 text-green-600 text-sm p-3 mb-6">
            {msg}
          </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-white border border-gray-200 p-8 mb-8">
            <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-black mb-6">
              {editProduct ? 'Edit Product' : 'Add New Product'}
            </h2>

            {msg && (
              <div className="bg-red-50 border border-red-200 text-red-500 text-sm p-3 mb-6">
                {msg}
              </div>
            )}

            <form onSubmit={submitForm} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Product Name
                </label>
                <input type="text" value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  required />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Category
                </label>
                <input type="text" value={form.category}
                  onChange={(e) => setForm({...form, category: e.target.value})}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  placeholder="Women, Men, Accessories..."
                  required />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Price (Rs.)
                </label>
                <input type="number" value={form.price}
                  onChange={(e) => setForm({...form, price: e.target.value})}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  required />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Stock
                </label>
                <input type="number" value={form.stock}
                  onChange={(e) => setForm({...form, stock: e.target.value})}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  required />
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Product Image
                </label>
                <div className="flex gap-6 items-start">
                  <div className="flex-1">
                    <label className={`flex flex-col items-center justify-center border-2 border-dashed border-gray-200 p-8 cursor-pointer hover:border-black transition ${uploading ? 'opacity-50' : ''}`}>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                      {uploading ? (
                        <p className="text-xs text-gray-400 uppercase tracking-widest">
                          Uploading...
                        </p>
                      ) : (
                        <>
                          <p className="text-2xl mb-2">↑</p>
                          <p className="text-xs text-gray-400 uppercase tracking-widest text-center">
                            Click to upload image
                          </p>
                          <p className="text-xs text-gray-300 mt-1">
                            JPG, PNG, WEBP supported
                          </p>
                        </>
                      )}
                    </label>
                  </div>
                  {imagePreview && (
                    <div className="w-32 h-40 bg-gray-50 overflow-hidden flex-shrink-0">
                      <img src={imagePreview} alt="Preview"
                        className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Description
                </label>
                <textarea value={form.description}
                  onChange={(e) => setForm({...form, description: e.target.value})}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                  rows="4" required />
              </div>

              <div className="md:col-span-2 flex gap-4">
                <button type="submit"
                  className="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
                  {editProduct ? 'Update Product' : 'Add Product'}
                </button>
                <button type="button" onClick={() => setShowForm(false)}
                  className="border border-gray-200 text-gray-500 px-8 py-3 text-xs uppercase tracking-widest hover:border-black hover:text-black transition">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        <div className="bg-white border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-100">
            <p className="text-xs uppercase tracking-widest text-gray-400">
              {products.length} Products
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-100">
                <tr>
                  {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                    <th key={h}
                      className="px-6 py-3 text-left text-xs uppercase tracking-widest text-gray-400 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map(product => (
                  <tr key={product._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-12 bg-gray-50 overflow-hidden flex-shrink-0">
                          <img src={product.image} alt={product.name}
                            className="w-full h-full object-cover" />
                        </div>
                        <span className="text-sm font-medium text-black">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs uppercase tracking-widest text-gray-400 border border-gray-200 px-2 py-1">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-black">
                      Rs. {product.price?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium ${product.stock > 0 ? 'text-black' : 'text-red-400'}`}>
                        {product.stock > 0 ? product.stock : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button onClick={() => openEdit(product)}
                          className="text-xs uppercase tracking-widest text-gray-400 hover:text-black underline transition">
                          Edit
                        </button>
                        <button onClick={() => deleteProduct(product._id)}
                          className="text-xs uppercase tracking-widest text-red-300 hover:text-red-500 underline transition">
                          Delete
                        </button>
                      </div>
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

export default ManageProducts;