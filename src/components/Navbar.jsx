import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-black text-white text-center text-xs py-2 tracking-widest uppercase">
        Free Delivery on Orders Above Rs. 2,500 &nbsp;|&nbsp; Cash on Delivery Available
      </div>

      {/* Main Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Left — Nav Links (Desktop) */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm text-gray-600 hover:text-black tracking-wide uppercase font-medium transition">
                Home
              </Link>
              <Link to="/?category=Women" className="text-sm text-gray-600 hover:text-black tracking-wide uppercase font-medium transition">
                Women
              </Link>
              <Link to="/?category=Men" className="text-sm text-gray-600 hover:text-black tracking-wide uppercase font-medium transition">
                Men
              </Link>
              <Link to="/?category=Sale" className="text-sm text-red-500 hover:text-red-700 tracking-wide uppercase font-medium transition">
                Sale
              </Link>
            </div>

            {/* Center — Logo */}
            <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
              <h1 className="text-2xl font-bold tracking-[0.3em] uppercase text-black">
                ShopNest
              </h1>
            </Link>

            {/* Right — Icons */}
            <div className="flex items-center gap-5 ml-auto">

              {/* Search Icon */}
              <button onClick={() => setSearchOpen(!searchOpen)}
                className="text-gray-600 hover:text-black transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
              </button>

              {/* Account */}
              {user ? (
                <div className="hidden md:flex items-center gap-4">
                  <Link to="/myorders"
                    className="text-sm text-gray-600 hover:text-black uppercase tracking-wide font-medium">
                    Orders
                  </Link>
                  <span className="text-sm text-gray-500">Hi, {user.name.split(' ')[0]}</span>
                  <button onClick={logoutHandler}
                    className="text-sm text-gray-600 hover:text-black uppercase tracking-wide font-medium">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-4">
                  <Link to="/login"
                    className="text-sm text-gray-600 hover:text-black uppercase tracking-wide font-medium">
                    Login
                  </Link>
                  <Link to="/register"
                    className="text-sm text-gray-600 hover:text-black uppercase tracking-wide font-medium">
                    Register
                  </Link>
                </div>
              )}

              {/* Admin */}
              {user && user.isAdmin && (
                <Link to="/admin"
                  className="hidden md:block text-sm text-gray-600 hover:text-black uppercase tracking-wide font-medium">
                  Admin
                </Link>
              )}

              {/* Cart */}
              <Link to="/cart" className="relative text-gray-600 hover:text-black transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </Link>

              {/* Mobile Hamburger */}
              <button onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden text-gray-600 hover:text-black">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar Dropdown */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                autoFocus
                className="flex-1 border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-black"
              />
              <button type="submit"
                className="bg-black text-white px-6 py-2 text-sm uppercase tracking-wide hover:bg-gray-800 transition">
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-4">
            <Link to="/" onClick={() => setMenuOpen(false)}
              className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
              Home
            </Link>
            <Link to="/?category=Women" onClick={() => setMenuOpen(false)}
              className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
              Women
            </Link>
            <Link to="/?category=Men" onClick={() => setMenuOpen(false)}
              className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
              Men
            </Link>
            <Link to="/?category=Sale" onClick={() => setMenuOpen(false)}
              className="block text-sm uppercase tracking-wide text-red-500 hover:text-red-700">
              Sale
            </Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}
              className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
              Contact
            </Link>
            {user ? (
              <>
                <Link to="/myorders" onClick={() => setMenuOpen(false)}
                  className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
                  My Orders
                </Link>
                <button onClick={logoutHandler}
                  className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)}
                  className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}
                  className="block text-sm uppercase tracking-wide text-gray-700 hover:text-black">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;