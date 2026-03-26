import { CheckCircle, Download, Home } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function OrderConfirmation() {
  const navigate = useNavigate()
  const orderNumber = 'SH' + Math.random().toString(36).substring(2, 11).toUpperCase()

  return (
    <section className="py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          {/* Success Icon */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle size={48} className="text-green-600" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-lg text-gray-600 mb-8">Thank you for your purchase. Your order has been successfully placed.</p>

          {/* Order Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              <div>
                <p className="text-sm text-gray-600 font-semibold uppercase">Order Number</p>
                <p className="text-xl font-bold text-gray-900">{orderNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold uppercase">Order Date</p>
                <p className="text-xl font-bold text-gray-900">{new Date().toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold uppercase">Estimated Delivery</p>
                <p className="text-xl font-bold text-gray-900">5-7 Business Days</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold uppercase">Status</p>
                <p className="text-xl font-bold text-green-600">Processing</p>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-bold text-gray-900 mb-3">What's Next?</h2>
            <ul className="space-y-2 text-gray-600">
              <li>✓ You will receive a confirmation email shortly with your order details</li>
              <li>✓ Your tracking information will be sent once your order ships</li>
              <li>✓ You can check your order status in your account dashboard</li>
              <li>✓ If you have any questions, contact our support team</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="btn-primary flex items-center justify-center gap-2"
            >
              <Home size={20} />
              Continue Shopping
            </button>
            <button className="btn-secondary flex items-center justify-center gap-2">
              <Download size={20} />
              Download Invoice
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
