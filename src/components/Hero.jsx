import { Link } from 'react-router-dom'

export default function Hero({ onAddToCart, firstProduct }) {
  return (
    <section className="hero-gradient text-white py-16 sm:py-24 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          Discover Premium Tech Products
        </h2>
        <p className="text-lg sm:text-xl mb-8 text-white/90 max-w-2xl mx-auto">
          Shop the latest gadgets and electronics with exclusive deals and fast shipping
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => firstProduct && onAddToCart(firstProduct)}
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors text-center"
          >
            Shop Now
          </button>
          <Link to="/about" className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors text-center">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}
