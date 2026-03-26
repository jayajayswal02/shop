import { useParams, useNavigate } from 'react-router-dom'
import { Star, ShoppingCart, ArrowLeft, Truck, Shield, RotateCcw } from 'lucide-react'

export default function ProductDetails({ products, onAddToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Shop
          </button>
        </div>
      </div>
    )
  }

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-semibold">
          <ArrowLeft size={20} />
          Back to Products
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div className="bg-gray-100 rounded-xl overflow-hidden mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="flex gap-2">
              <div className="w-20 h-20 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="w-20 h-20 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="w-20 h-20 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-600 font-semibold">{product.rating}</span>
              <span className="text-gray-500">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-6 pb-6 border-b">
              <p className="text-sm text-gray-500 line-through mb-2">${(product.price * 1.2).toFixed(2)}</p>
              <p className="text-5xl font-bold text-indigo-600">${product.price}</p>
              <p className="text-green-600 font-semibold mt-2">Save ${(product.price * 0.2).toFixed(2)}</p>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Add to Cart */}
            <button
              onClick={() => onAddToCart(product)}
              className="btn-primary w-full mb-4 flex items-center justify-center gap-2 py-4 text-lg"
            >
              <ShoppingCart size={24} />
              Add to Cart
            </button>

            {/* Benefits */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Truck className="text-indigo-600" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">Free Shipping</p>
                  <p className="text-sm text-gray-600">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Shield className="text-indigo-600" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">Secure Payment</p>
                  <p className="text-sm text-gray-600">100% secured transactions</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <RotateCcw className="text-indigo-600" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">Easy Returns</p>
                  <p className="text-sm text-gray-600">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
