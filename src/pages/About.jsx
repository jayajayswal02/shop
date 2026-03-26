import { Award, Users, Globe, Zap } from 'lucide-react'

export default function About() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">About ShopHub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted destination for premium tech products with exceptional customer service since 2020.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-r from-indigo-50 to-pink-50 rounded-xl p-8 sm:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            At ShopHub, we believe technology should be accessible to everyone. Our mission is to provide the highest quality tech products at competitive prices, backed by exceptional customer service and support. We carefully curate every product to ensure it meets our strict quality standards.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-indigo-600" size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600">Hand-picked products from trusted brands</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-pink-600" size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Fast Shipping</h3>
              <p className="text-gray-600">Quick delivery to your doorstep</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-indigo-600" size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Dedicated customer service team</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="text-pink-600" size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Global Reach</h3>
              <p className="text-gray-600">Shipping worldwide with ease</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-8 mb-16">
          <div className="bg-white shadow-lg rounded-lg p-8 text-center">
            <p className="text-4xl font-bold text-indigo-600 mb-2">50K+</p>
            <p className="text-gray-600 font-semibold">Happy Customers</p>
          </div>
          <div className="bg-white shadow-lg rounded-lg p-8 text-center">
            <p className="text-4xl font-bold text-pink-600 mb-2">1000+</p>
            <p className="text-gray-600 font-semibold">Products Available</p>
          </div>
          <div className="bg-white shadow-lg rounded-lg p-8 text-center">
            <p className="text-4xl font-bold text-indigo-600 mb-2">4.8★</p>
            <p className="text-gray-600 font-semibold">Average Rating</p>
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Team</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto">
            ShopHub is powered by a passionate team of tech enthusiasts dedicated to delivering the best experience to our customers. From product curation to customer support, we're committed to excellence in every interaction.
          </p>
        </div>
      </div>
    </section>
  )
}
