import { ShoppingCart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header({ cart, onCartClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 hidden sm:block">ShopHub</h1>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">Home</Link>
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">Products</Link>
            <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">Contact</Link>
            <Link to="/faq" className="text-gray-700 hover:text-indigo-600 font-medium">FAQ</Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 w-64">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent ml-2 outline-none w-full text-sm"
            />
          </div>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-700 hover:text-indigo-600 transition-colors"
            >
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3 border-t">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 py-2">Home</Link>
            <Link to="/" className="text-gray-700 hover:text-indigo-600 py-2">Products</Link>
            <Link to="/about" className="text-gray-700 hover:text-indigo-600 py-2">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 py-2">Contact</Link>
            <Link to="/faq" className="text-gray-700 hover:text-indigo-600 py-2">FAQ</Link>
            <Link to="/profile" className="text-gray-700 hover:text-indigo-600 py-2">Profile</Link>
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 mt-2">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent ml-2 outline-none w-full text-sm"
              />
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
