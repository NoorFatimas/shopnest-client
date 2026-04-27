import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import axios from '../utils/axios';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.log(err);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setReviewMsg('');
    setReviewError('');
    try {
      await axios.post(`/products/${id}/reviews`, { rating, comment });
      setReviewMsg('Review submitted successfully!');
      setComment('');
      const { data } = await axios.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Error submitting review');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-4xl px-6">
        <div className="grid grid-cols-2 gap-8">
          <div className="bg-gray-100 aspect-[3/4]"></div>
          <div className="space-y-4 pt-8">
            <div className="bg-gray-100 h-4 w-1/3"></div>
            <div className="bg-gray-100 h-8 w-3/4"></div>
            <div className="bg-gray-100 h-4 w-1/4"></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-400 text-sm uppercase tracking-widest">Product not found</p>
        <Link to="/" className="mt-4 block text-xs underline text-gray-500 hover:text-black">
          Back to Home
        </Link>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-widest mb-8">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <span>/</span>
          <span
            className="hover:text-black cursor-pointer transition"
            onClick={() => window.history.back()}
          >
            {product.category}
          </span>
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Image */}
          <div className="bg-gray-50 aspect-[3/4] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">
              {product.category}
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-black mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            {product.numReviews > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(star => (
                    <span key={star}
                      className={`text-sm ${star <= Math.round(product.rating) ? 'text-black' : 'text-gray-300'}`}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-xs text-gray-400">
                  ({product.numReviews} {product.numReviews === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            )}

            <p className="text-2xl font-semibold text-black mb-4">
              Rs. {product.price?.toLocaleString()}
            </p>

            <div className="w-12 border-t border-gray-200 mb-6"></div>

            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Stock */}
            <p className={`text-xs uppercase tracking-widest mb-6 ${
              product.stock > 0 ? 'text-gray-500' : 'text-red-400'
            }`}>
              {product.stock > 0 ? `In Stock — ${product.stock} units available` : 'Out of Stock'}
            </p>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full py-4 text-sm uppercase tracking-widest transition ${
                added
                  ? 'bg-gray-700 text-white'
                  : product.stock === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              {added ? '✓ Added to Cart' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            {/* Delivery Info */}
            <div className="mt-8 space-y-3 border-t border-gray-100 pt-6">
              <div className="flex items-center gap-3">
                <span className="text-gray-400 text-sm">🚚</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">
                  Free delivery on orders above Rs. 2,500
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-400 text-sm">💵</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">
                  Cash on delivery available
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-400 text-sm">↩️</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">
                  Easy returns within 7 days
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-20 border-t border-gray-100 pt-12">
          <h2 className="text-sm uppercase tracking-[0.3em] text-black font-semibold mb-8">
            Customer Reviews
          </h2>

          {product.reviews.length === 0 ? (
            <p className="text-gray-400 text-sm">
              No reviews yet. Be the first to review this product!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {product.reviews.map((r, i) => (
                <div key={i} className="border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-black">{r.name}</span>
                    <div className="flex">
                      {[1,2,3,4,5].map(star => (
                        <span key={star}
                          className={`text-xs ${star <= r.rating ? 'text-black' : 'text-gray-200'}`}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm">{r.comment}</p>
                </div>
              ))}
            </div>
          )}

          {/* Write Review */}
          {user ? (
            <div className="border border-gray-200 p-8 max-w-xl">
              <h3 className="text-xs uppercase tracking-[0.3em] text-black font-semibold mb-6">
                Write a Review
              </h3>

              {reviewMsg && (
                <div className="bg-gray-50 border border-gray-200 text-gray-600 text-sm p-3 mb-4">
                  {reviewMsg}
                </div>
              )}
              {reviewError && (
                <div className="bg-red-50 border border-red-200 text-red-500 text-sm p-3 mb-4">
                  {reviewError}
                </div>
              )}

              <form onSubmit={submitReview} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                    Rating
                  </label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(star => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className={`text-2xl transition ${
                          star <= rating ? 'text-black' : 'text-gray-200'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                    Your Review
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                    rows="4"
                    placeholder="Share your thoughts about this product..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition"
                >
                  Submit Review
                </button>
              </form>
            </div>
          ) : (
            <div className="border border-gray-100 p-6 max-w-xl text-center">
              <p className="text-gray-400 text-sm mb-4">
                Please sign in to write a review
              </p>
              <Link to="/login"
                className="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition inline-block">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;