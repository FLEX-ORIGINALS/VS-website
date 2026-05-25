import { useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { motion } from 'framer-motion'
import productsData from './data/products'

export default function App() {
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
    const [menuOpen, setMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] =
    useState('All')

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const categories = [
    'All',
    'T-Shirts',
    'Polos',
    'Hoodies',
    'Shirts',
  ]

  const filteredProducts = productsData.filter(
    (product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory

      return matchesSearch && matchesCategory
    }
  )

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md border-b border-zinc-800 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-[0.3em]">
            FLEX ORIGINALS
          </h1>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
            <a href="#shop">Shop</a>
            <a href="#about">About</a>
            <a href="#instagram">Instagram</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="border border-white px-4 py-2 rounded-full">
              Cart ({cart.length})
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-3xl"
              style={{ cursor: 'pointer' }}
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden bg-black border-t border-zinc-800 px-6 py-6 flex flex-col gap-6 uppercase tracking-widest">
            <a href="#shop">Shop</a>
            <a href="#about">About</a>
            <a href="#instagram">Instagram</a>
            <a href="#contact">Contact</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-bold tracking-[0.3em]"
        >
          FLEX ORIGINALS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-zinc-400 mt-8 max-w-xl"
        >
          Luxury menswear designed for modern confidence.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-10 bg-white text-black px-8 py-4 rounded-full font-semibold cursor-pointer"
        >
          Shop Collection
        </motion.button>
      </section>

      {/* SHOP */}
      <section
        id="shop"
        className="max-w-7xl mx-auto px-6 pb-24"
      >
        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full bg-zinc-900 border border-zinc-800 px-5 py-4 rounded-2xl outline-none"
        />

        {/* FILTERS */}
        <div className="flex flex-wrap gap-4 mt-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              style={{ cursor: 'pointer' }}
              className={`px-5 py-2 rounded-full border transition ${
                selectedCategory === category
                  ? 'bg-white text-black'
                  : 'border-zinc-700 text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {filteredProducts.map((product) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={product.id}
              className="bg-zinc-900 rounded-3xl overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />

              <div className="p-6">
                <p className="text-zinc-500 uppercase text-sm tracking-widest">
                  {product.category}
                </p>

                <h3 className="text-2xl font-semibold mt-2">
                  {product.name}
                </h3>

                <p className="text-zinc-400 mt-4">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-xl font-bold">
                    ৳{product.price}
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    style={{ cursor: 'pointer' }}
                    className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 hover:bg-zinc-200 transition-all duration-300 relative z-10"
                  >
                    Add to Cart
                  </button>
                </div>

                <a
                  href="https://wa.me/8801000000000"
                  target="_blank"
                  className="block text-center mt-5 border border-white py-3 rounded-xl cursor-pointer hover:bg-white hover:text-black transition duration-300"
                >
                  Order on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CART */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-zinc-900 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-6">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <p className="text-zinc-400">
              Your cart is empty.
            </p>
          ) : (
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between border-b border-zinc-800 pb-4"
                >
                  <span>{item.name}</span>

                  <span>৳{item.price}</span>
                </div>
              ))}

              <div className="flex justify-between pt-6 text-2xl font-bold">
                <span>Total</span>

                <span>
                  ৳
                  {cart.reduce(
                    (total, item) =>
                      total + item.price,
                    0
                  )}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-32 text-center max-w-4xl mx-auto px-6"
      >
        <h2 className="text-5xl font-bold mb-10">
          About FLEX ORIGINALS
        </h2>

        <p className="text-zinc-400 leading-8 text-lg">
          FLEX ORIGINALS is a modern menswear
          brand focused on luxury aesthetics,
          comfort, and confidence.
        </p>
      </section>
    {/* INSTAGRAM */}
    <section
      id="instagram"
      className="py-24 max-w-7xl mx-auto px-6"
    >
      <h2 className="text-5xl font-bold text-center mb-14">
        Instagram
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <img
          src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
          className="rounded-3xl h-64 w-full object-cover"
        />

        <img
          src="https://images.unsplash.com/photo-1503341504253-dff4815485f1"
          className="rounded-3xl h-64 w-full object-cover"
        />

        <img
          src="https://images.unsplash.com/photo-1556821840-3a63f95609a7"
          className="rounded-3xl h-64 w-full object-cover"
        />

        <img
          src="https://images.unsplash.com/photo-1603252109303-2751441dd157"
          className="rounded-3xl h-64 w-full object-cover"
        />
      </div>
    </section>
      {/* CONTACT */}
      <section
        id="contact"
        className="py-24 text-center"
      >
        <h2 className="text-5xl font-bold mb-10">
          Contact
        </h2>

        <a
          href="https://wa.me/8801000000000"
          target="_blank"
          className="bg-white text-black px-8 py-4 rounded-full font-semibold"
        >
          Chat on WhatsApp
        </a>
      </section>
      <footer className="border-t border-zinc-800 py-10 text-center text-zinc-500">
        © 2026 FLEX ORIGINALS. All rights reserved.
      </footer>
      </div>
  )
}