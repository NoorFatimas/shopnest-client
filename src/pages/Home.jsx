import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import axios from '../utils/axios';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const searchQuery = params.get('search') || '';
  const categoryQuery = params.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState(categoryQuery);
  useEffect(() => {
  const timer = setInterval(() => {
    setCurrentSlide(prev => (prev === 2 ? 0 : prev + 1));
  }, 4000);
  return () => clearInterval(timer);
}, []);

  useEffect(() => {
    setActiveCategory(categoryQuery);
  }, [categoryQuery]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/products');
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);
  

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="bg-white min-h-screen">

      {/* Hero Banner
      <div className="relative bg-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-36 flex flex-col items-center text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-4">
            New Collection 2025
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-black tracking-tight leading-tight mb-6">
            Redefine Your Style
          </h1>
          <p className="text-gray-500 text-sm md:text-base max-w-md mb-8">
            Discover our latest collection of premium fashion — crafted for the modern Pakistani woman and man.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveCategory('Women')}
              className="bg-black text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-gray-800 transition"
            >
              Shop Women
            </button>
            <button
              onClick={() => setActiveCategory('Men')}
              className="bg-white text-black border border-black px-8 py-3 text-sm uppercase tracking-widest hover:bg-gray-50 transition"
            >
              Shop Men
            </button>
          </div>
        </div>
      </div> */}
      {/* Hero Slideshow */}
        <div className="relative w-full overflow-hidden bg-gray-100 h-[500px] md:h-[600px]">
  {/* Slides */}
  {[
    // {
    //   image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
    //   tag: 'New Collection 2025',
    //   title: 'Elegance Redefined',
    //   subtitle: 'Discover our latest women\'s collection — crafted for the modern Pakistani woman.',
    //   btn1: 'Shop Women', btn1Link: '/?category=Women',
    //   btn2: 'Explore Now', btn2Link: '/',
    // },
    {
  image: 'https://images.unsplash.com/photo-1589363460779-cd717d2ed8fa?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  tag: 'New Collection 2025',
  title: 'Elegance Redefined',
  subtitle: 'Discover our latest women\'s collection — crafted for the modern Pakistani woman.',
  btn1: 'Shop Women', btn1Link: '/?category=Women',
  btn2: 'Explore Now', btn2Link: '/',
},
    {
      image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D',
      tag: 'Men\'s Collection',
      title: 'Redefine Your Style',
      subtitle: 'Premium menswear for the modern Pakistani man.',
      btn1: 'Shop Men', btn1Link: '/?category=Men',
      btn2: 'View All', btn2Link: '/',
    },
    {
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80',
      tag: 'Season Sale',
      title: 'Up to 50% Off',
      subtitle: 'Limited time offer on selected items. Shop before it\'s gone.',
      btn1: 'Shop Sale', btn1Link: '/?category=Sale',
      btn2: 'View All', btn2Link: '/',
    },
  ].map((slide, index) => (
    <div
      key={index}
      className={`absolute inset-0 transition-opacity duration-1000 ${
        index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
      }`}
    >
      <div
        className="w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${slide.image})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 py-32 md:py-48">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-300 mb-4">
            {slide.tag}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            {slide.title}
          </h1>
          <p className="text-gray-200 text-sm md:text-base max-w-md mb-8">
            {slide.subtitle}
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => { setActiveCategory(slide.btn1Link.split('=')[1] || 'All'); }}
              className="bg-white text-black px-8 py-3 text-xs uppercase tracking-widest hover:bg-gray-100 transition"
            >
              {slide.btn1}
            </button>
            <button
              onClick={() => setActiveCategory('All')}
              className="border border-white text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition"
            >
              {slide.btn2}
            </button>
          </div>
        </div>
      </div>
    </div>
  ))}

  {/* Dots */}
  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
    {[0,1,2].map(i => (
      <button
        key={i}
        onClick={() => setCurrentSlide(i)}
        className={`w-2 h-2 rounded-full transition-all ${
          i === currentSlide ? 'bg-white w-6' : 'bg-white bg-opacity-50'
        }`}
      />
    ))}
  </div>

  {/* Arrows */}
  <button
    onClick={() => setCurrentSlide(prev => (prev === 0 ? 2 : prev - 1))}
    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white bg-opacity-20 hover:bg-opacity-40 flex items-center justify-center transition"
  >
    <span className="text-white text-lg">‹</span>
  </button>
  <button
    onClick={() => setCurrentSlide(prev => (prev === 2 ? 0 : prev + 1))}
    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white bg-opacity-20 hover:bg-opacity-40 flex items-center justify-center transition"
  >
    <span className="text-white text-lg">›</span>
  </button>
</div>


      {/* Category Tabs */}
      <div className="border-b border-gray-200 sticky top-16 bg-white z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-0 overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-4 text-xs uppercase tracking-widest font-medium whitespace-nowrap border-b-2 transition ${
                  activeCategory === cat
                    ? 'border-black text-black'
                    : 'border-transparent text-gray-400 hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Search Result Label */}
        {searchQuery && (
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Search results for: <span className="font-semibold text-black">"{searchQuery}"</span>
            </p>
            <button
              onClick={() => navigate('/')}
              className="text-xs uppercase tracking-widest text-gray-400 hover:text-black underline"
            >
              Clear
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-100 aspect-[3/4] mb-3"></div>
                <div className="bg-gray-100 h-3 w-3/4 mb-2"></div>
                <div className="bg-gray-100 h-3 w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-gray-300 text-6xl mb-4">◻</p>
            <p className="text-gray-400 text-sm uppercase tracking-widest">No products found</p>
            <button
              onClick={() => { setActiveCategory('All'); navigate('/'); }}
              className="mt-6 text-xs uppercase tracking-widest underline text-gray-500 hover:text-black"
            >
              View All Products
            </button>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <p className="text-xs text-gray-400 uppercase tracking-widest">
                {filtered.length} Products
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
              {filtered.map(product => (
                <div key={product._id} className="group cursor-pointer">
                  {/* Image */}
                  <Link to={`/product/${product._id}`}>
                    <div className="relative overflow-hidden bg-gray-50 aspect-[3/4] mb-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      {product.stock === 0 && (
                        <div className="absolute inset-0 bg-white bg-opacity-60 flex items-center justify-center">
                          <span className="text-xs uppercase tracking-widest text-gray-500">
                            Sold Out
                          </span>
                        </div>
                      )}
                      {/* Quick Add */}
                      {product.stock > 0 && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            dispatch(addToCart(product));
                          }}
                          className="absolute bottom-0 left-0 right-0 bg-black text-white text-xs uppercase tracking-widest py-3 translate-y-full group-hover:translate-y-0 transition duration-300"
                        >
                          Quick Add
                        </button>
                      )}
                    </div>
                  </Link>

                  {/* Info */}
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                      {product.category}
                    </p>
                    <Link to={`/product/${product._id}`}>
                      <h3 className="text-sm text-black font-medium hover:text-gray-600 transition truncate">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm font-semibold text-black">
                        Rs. {product.price?.toLocaleString()}
                      </p>
                      {product.rating > 0 && (
                        <p className="text-xs text-gray-400">
                          ★ {product.rating?.toFixed(1)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Newsletter Banner */}
      <div className="bg-gray-50 border-t border-gray-200 py-16 mt-10">
        <div className="max-w-xl mx-auto text-center px-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-3">
            Stay Updated
          </p>
          <h2 className="text-2xl font-bold text-black mb-2">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Get the latest arrivals and exclusive offers straight to your inbox.
          </p>
          <div className="flex gap-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
            />
            <button className="bg-black text-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;