import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import Profile from './pages/Profile'
import Cart from './components/Cart'
import InquiryModal from './components/InquiryModal'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const products = [
    {
      id: 1,
      name: 'Premium Headphones',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
      category: 'Electronics',
      rating: 4.5,
      reviews: 128,
      description: 'Experience premium sound quality with noise cancellation technology. Perfect for music lovers and professionals.'
    },
    {
      id: 2,
      name: 'Wireless Earbuds',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop',
      category: 'Electronics',
      rating: 4.8,
      reviews: 256,
      description: 'Compact and powerful wireless earbuds with 24-hour battery life and premium sound.'
    },
    {
      id: 3,
      name: 'Smart Watch',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
      category: 'Wearables',
      rating: 4.6,
      reviews: 189,
      description: 'Stay connected with our latest smartwatch featuring health tracking and notifications.'
    },
    {
      id: 4,
      name: 'Wireless Speaker',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop',
      category: 'Audio',
      rating: 4.4,
      reviews: 342,
      description: 'Portable wireless speaker with crystal clear sound and deep bass.'
    },
    {
      id: 5,
      name: 'USB-C Hub',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop',
      category: 'Accessories',
      rating: 4.3,
      reviews: 94,
      description: 'Multi-port USB-C hub for connecting all your devices seamlessly.'
    },
    {
      id: 6,
      name: 'Phone Stand',
      price: 24.99,
      image: 'https://imgs.search.brave.com/sIX0ZiV7HbfYQ1b6kVYKukemayj-bO1g5s9yK5DRjbk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kamQx/eHFqeDJrZG52LmNs/b3VkZnJvbnQubmV0/L3Bob3Rvcy8zNS8x/MS80NzI2MjhfMzEz/NjdfTDIuanBn',
      category: 'Accessories',
      rating: 4.7,
      reviews: 156,
      description: 'Adjustable phone stand for desk, compatible with all phone sizes.'
    },
    {
      id: 7,
      name: '4K Webcam',
      price: 129.99,
      image: 'https://imgs.search.brave.com/J4DNusANw8QS2QA9G3c2DCv7N01ynyN0yUztrkVbkgk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9rcmVv/LXRlY2guY29tL2Nk/bi9zaG9wL2ZpbGVz/L3VudGl0bGVkLjI5/Ny5wbmc_dj0xNzcx/MjQ3MDM0JndpZHRo/PTEyMDA',
      category: 'Electronics',
      rating: 4.5,
      reviews: 203,
      description: '4K resolution webcam with auto-focus for crystal clear video calls.'
    },
    {
      id: 8,
      name: 'Keyboard & Mouse Combo',
      price: 99.99,
      image: 'https://imgs.search.brave.com/lWWje-6kpnR3fCgAkx5lm8Cc0HXWPW2_BCDPFOfB_eQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50YXRhY3JvbWEu/Y29tL0Nyb21hJTIw/QXNzZXRzL0NvbXB1/dGVycyUyMFBlcmlw/aGVyYWxzL0NvbXB1/dGVyJTIwQWNjZXNz/b3JpZXMlMjBhbmQl/MjBUYWJsZXRzJTIw/QWNjZXNzb3JpZXMv/SW1hZ2VzLzIzNzcx/OV8wX3RzZHB1Ny5w/bmc',
      category: 'Accessories',
      rating: 4.6,
      reviews: 287,
      description: 'Wireless keyboard and mouse combo for comfortable typing and navigation.'
    },
  ]

  const addToCart = (product) => {
    setSelectedProduct(product)
    setIsInquiryOpen(true)
  }

  const handleInquirySubmit = (inquiryData) => {
    // Add to cart with quantity from inquiry
    const existingItem = cart.find(item => item.id === selectedProduct.id)
    const quantity = parseInt(inquiryData.quantity)
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === selectedProduct.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ))
    } else {
      setCart([...cart, { ...selectedProduct, quantity }])
    }

    // Log the inquiry for business purposes
    console.log('Inquiry Submitted:', {
      product: selectedProduct.name,
      ...inquiryData,
      timestamp: new Date().toLocaleString()
    })

    // Close modal and show notification
    setIsInquiryOpen(false)
    setSelectedProduct(null)
    alert(`Thank you ${inquiryData.name}! Your inquiry has been received. ${inquiryData.quantity} item(s) added to cart.`)
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header cart={cart} onCartClick={() => setShowCart(!showCart)} />
        
        <main className="flex-grow">
          {!showCart ? (
            <Routes>
              <Route path="/" element={<Home products={products} onAddToCart={addToCart} />} />
              <Route path="/product/:id" element={<ProductDetails products={products} onAddToCart={addToCart} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/checkout" element={<Checkout cart={cart} />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          ) : (
            <Cart
              items={cart}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onContinueShopping={() => setShowCart(false)}
            />
          )}
        </main>

        <InquiryModal
          isOpen={isInquiryOpen}
          product={selectedProduct}
          onClose={() => {
            setIsInquiryOpen(false)
            setSelectedProduct(null)
          }}
          onSubmit={handleInquirySubmit}
        />

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
