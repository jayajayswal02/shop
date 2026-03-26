import Hero from '../components/Hero'
import Products from '../components/Products'

export default function Home({ products, onAddToCart }) {
  return (
    <>
      <Hero onAddToCart={onAddToCart} firstProduct={products[0]} />
      <Products products={products} onAddToCart={onAddToCart} />
    </>
  )
}
