import { Star, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Products({ products, onAddToCart }) {
  return (
    <section className="py-12 sm:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center">
          Featured Products
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Explore our collection of premium tech gadgets
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map(product => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="card-hover bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden h-48 sm:h-56 bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Sale
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2 line-clamp-2">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-500 line-through">${(product.price * 1.2).toFixed(2)}</p>
                    <p className="text-2xl font-bold text-gray-900">${product.price}</p>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    onAddToCart(product)
                  }}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
