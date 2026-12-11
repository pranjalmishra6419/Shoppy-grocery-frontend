import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'
import { FaSearch, FaShoppingCart, FaBolt } from 'react-icons/fa'
import "../Pages/CSS/Product.css"

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Products = () => {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [addedId, setAddedId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API}/api/product/get-all`, {
        headers: {
          'Authorization': sessionStorage.getItem('token')
        }
      })
      setProducts(res.data.products || [])
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API}/api/category/get-all`, {
        headers: { Authorization: sessionStorage.getItem('token') }
      })
      setCategories(res.data.category || [])
    } catch (error) { console.log(error) }
  }

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    if (!cart.some(item => item._id === product._id)) {
      cart.push(product)
      localStorage.setItem('cart', JSON.stringify(cart))
      window.dispatchEvent(new Event('cart-updated'))
    }
    setAddedId(product._id)
    setTimeout(() => setAddedId(null), 1500)
  }

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  useEffect(() => {
    const catParam = searchParams.get('category')
    if (catParam) setSelectedCategory(catParam)
  }, [searchParams])

  const handleBuyNow = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()

    const res = await axios.post(`${API}/api/order/create`, {
      productId: selectedProduct._id,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
    })

    const opt = {
      key: res.data.key,
      amount: res.data.order.amount,
      currency: 'INR',
      name: "FreshPic",
      description: "Order Payment",
      order_id: res.data.order.id,

      handler: async (response) => {
        const verifyRes = await axios.post(`${API}/api/order/verify`, response)
        console.log(verifyRes)
        alert('Payment successful! Order placed.')
      }
    }

    const payment = new window.Razorpay(opt)
    payment.open()

    setShowModal(false)
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: ''
    })
  }

  const filteredProducts = products.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.productCategory?._id === selectedCategory
    const q = searchQuery.trim().toLowerCase()
    const matchesSearch = !q ||
      item.productName?.toLowerCase().includes(q) ||
      item.productDesc?.toLowerCase().includes(q)
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Header />

      <div className="products-page">
        <div className="container">
          <div className="products-header">
            <div>
              <span className="products-eyebrow">Our Catalog</span>
              <h2>All Products</h2>
            </div>

            <div className="search-box">
              <FaSearch />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="category-filter">
            <button
              className={selectedCategory === 'All' ? 'active' : ''}
              onClick={() => setSelectedCategory('All')}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat._id}
                className={selectedCategory === cat._id ? 'active' : ''}
                onClick={() => setSelectedCategory(cat._id)}
              >
                {cat.categoryName}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="products-empty">Loading products...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="products-empty">No products found matching your filter.</div>
          ) : (
            <div className="product-list">
              {filteredProducts.map((item) => (
                <div className="product-card" key={item._id}>
                  <div className="product-img-wrap">
                    <img
                      src={item.productImage?.[0]?.image}
                      alt={item.productName}
                    />
                    {item?.productCategory?.categoryName && (
                      <span className="product-cat-tag">
                        {item.productCategory.categoryName}
                      </span>
                    )}
                  </div>

                  <div className="product-card-body">
                    <h3>{item.productName}</h3>
                    <p className="product-desc">{item.productDesc}</p>
                    <div className="product-price">₹{item.productPrice}</div>

                    <div className="product-actions">
                      <button
                        className={`btn-cart ${addedId === item._id ? 'added' : ''}`}
                        onClick={() => addToCart(item)}
                      >
                        <FaShoppingCart /> {addedId === item._id ? 'Added!' : 'Add to Cart'}
                      </button>
                      <button className="btn-buy" onClick={() => handleBuyNow(item)}>
                        <FaBolt /> Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Order Modal */}
      {showModal && selectedProduct && (
        <div className="modal-overlay">
          <div className="order-modal">
            <button
              className="close-btn"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>

            <h2>Place Your Order</h2>

            <div className="selected-product">
              <h3>{selectedProduct.productName}</h3>
              <p>Price: ₹{selectedProduct.productPrice}</p>
            </div>

            <form onSubmit={handlePlaceOrder}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  placeholder="Enter your full address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="total-amount">
                Total Amount: ₹{selectedProduct.productPrice}
              </div>

              <button type="submit" className="place-order-btn">
                Pay & Place Order
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Products
