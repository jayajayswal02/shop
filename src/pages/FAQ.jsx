import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for all products. If you are not satisfied with your purchase, you can return it within 30 days for a full refund or exchange. Please ensure the product is in original condition with all packaging.'
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping typically takes 5-7 business days. We also offer expedited shipping options (2-3 business days) at checkout. You will receive tracking information via email once your order ships.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Yes, we ship to most countries worldwide. International shipping times vary from 10-21 business days depending on the destination. International orders may be subject to customs duties and taxes.'
    },
    {
      question: 'Are your products authentic?',
      answer: 'Absolutely! All products at ShopHub are 100% authentic and sourced directly from authorized distributors. We guarantee the authenticity of every item sold on our platform.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, and Google Pay. All payments are secured with SSL encryption technology.'
    },
    {
      question: 'How can I track my order?',
      answer: 'Once your order ships, you will receive a tracking number via email. You can use this number to track your package on the carrier\'s website. You can also check your order status in your ShopHub account.'
    },
    {
      question: 'What is your warranty policy?',
      answer: 'All products come with manufacturer warranties. Additional extended warranty options are available at checkout for eligible products. Warranty details vary by product.'
    },
    {
      question: 'How do I contact customer support?',
      answer: 'You can reach our customer support team via email at support@shophub.com or call us at +1 (555) 123-4567. We\'re available Monday-Friday, 9 AM-6 PM EST, and Saturday 10 AM-4 PM EST.'
    },
  ]

  return (
    <section className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">Find answers to common questions about our products and services.</p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 text-left">{faq.question}</span>
                <ChevronDown
                  size={24}
                  className={`text-indigo-600 flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 border-t border-gray-200">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Need Help */}
        <div className="mt-12 bg-gradient-to-r from-indigo-50 to-pink-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Still need help?</h2>
          <p className="text-gray-600 mb-4">Can't find what you're looking for? Our support team is here to help!</p>
          <button className="btn-primary">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  )
}
