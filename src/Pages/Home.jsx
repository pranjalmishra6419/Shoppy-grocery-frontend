import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import {
    FaArrowRight,
    FaChevronLeft,
    FaChevronRight,
    FaTruck,
    FaShieldAlt,
    FaUndo,
    FaHeadset,
    FaShoppingCart
} from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/Home.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Home = () => {
    const [sliders, setSliders] = useState([])
    const [categories, setCategories] = useState([])
    const [products, setProducts] = useState([])
    const [active, setActive] = useState(0)
    const [addedId, setAddedId] = useState(null)

    useEffect(() => {
        axios.get(`${API}/api/slider/get-all`)
            .then(res => setSliders(res.data.sliders || []))
            .catch(err => console.log('Slider error:', err))

        axios.get(`${API}/api/category/get-all`)
            .then(res => setCategories(res.data.category || []))
            .catch(err => console.log('Category error:', err))

        axios.get(`${API}/api/product/get-all`)
            .then(res => setProducts((res.data.products || []).slice(0, 8)))
            .catch(err => console.log('Product error:', err))
    }, [])

    useEffect(() => {
        if (sliders.length < 2) return
        const timer = setInterval(() => setActive(old => (old + 1) % sliders.length), 4500)
        return () => clearInterval(timer)
    }, [sliders])

    const prevSlide = () => setActive(old => (old - 1 + sliders.length) % sliders.length)
    const nextSlide = () => setActive(old => (old + 1) % sliders.length)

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

    return (
        <>
            <Header />
            <main className="home-page">
                {/* Hero Slider */}
                <section className="home-slider">
                    {sliders.length > 0 ? sliders.map((item, index) => (
                        <div className={`home-slide ${index === active ? 'active' : ''}`} key={item._id}>
                            <img src={item.image} alt={item.title || 'Store slider'} />
                            <div className="home-slide-content">
                                <span className="hero-badge">New Collection 2026</span>
                                <h1>{item.title || 'Curated Essentials for Modern Living'}</h1>
                                <p>{item.subtitle || 'Discover top-rated tech, fashion, and lifestyle picks at unbeatable prices.'}</p>
                                <div className="hero-actions">
                                    <Link to="/products" className="hero-primary-btn">
                                        Shop Now <FaArrowRight />
                                    </Link>
                                    <Link to="/about" className="hero-secondary-btn">Learn More</Link>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="home-empty-slide">
                            <div className="home-empty-inner">
                                <span className="hero-badge">Welcome to FreshPic</span>
                                <h1>Discover Products You Will Love</h1>
                                <p>Curated electronics, fashion, home essentials, and accessories with fast delivery.</p>
                                <div className="hero-actions" style={{ justifyContent: 'center' }}>
                                    <Link to="/products" className="hero-primary-btn">
                                        Explore Products <FaArrowRight />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {sliders.length > 1 && (
                        <>
                            <button className="slider-arrow prev" onClick={prevSlide} aria-label="Previous slide">
                                <FaChevronLeft />
                            </button>
                            <button className="slider-arrow next" onClick={nextSlide} aria-label="Next slide">
                                <FaChevronRight />
                            </button>
                            <div className="slider-dots">
                                {sliders.map((item, index) => (
                                    <button
                                        key={item._id}
                                        className={index === active ? 'active' : ''}
                                        onClick={() => setActive(index)}
                                        aria-label={`Show slide ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </section>

                {/* Trust Features */}
                <section className="home-section trust-strip">
                    <div className="trust-grid">
                        <div className="trust-card">
                            <div className="trust-icon"><FaTruck /></div>
                            <div>
                                <h3>Fast Free Delivery</h3>
                                <p>Complimentary shipping on orders above ₹999</p>
                            </div>
                        </div>
                        <div className="trust-card">
                            <div className="trust-icon"><FaShieldAlt /></div>
                            <div>
                                <h3>Secure Checkout</h3>
                                <p>100% protected Razorpay online payments</p>
                            </div>
                        </div>
                        <div className="trust-card">
                            <div className="trust-icon"><FaUndo /></div>
                            <div>
                                <h3>Easy 7-Day Returns</h3>
                                <p>Hassle-free returns & instant refunds</p>
                            </div>
                        </div>
                        <div className="trust-card">
                            <div className="trust-icon"><FaHeadset /></div>
                            <div>
                                <h3>24/7 Support</h3>
                                <p>Dedicated help whenever you need it</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories */}
                {categories.length > 0 && (
                    <section className="home-section">
                        <div className="section-head">
                            <div>
                                <span className="section-eyebrow">Browse</span>
                                <h2>Shop by Category</h2>
                            </div>
                            <Link to="/products" className="section-link">
                                All Categories <FaArrowRight />
                            </Link>
                        </div>

                        <div className="category-grid">
                            {categories.map((cat) => (
                                <Link
                                    to={`/products?category=${cat._id}`}
                                    className="category-card"
                                    key={cat._id}
                                >
                                    <div className="category-img-wrap">
                                        <img src={cat.image} alt={cat.categoryName} />
                                    </div>
                                    <div className="category-card-body">
                                        <h3>{cat.categoryName}</h3>
                                        <span>Explore <FaArrowRight /></span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Featured Products */}
                <section className="home-section">
                    <div className="section-head">
                        <div>
                            <span className="section-eyebrow">Trending Now</span>
                            <h2>Featured Products</h2>
                        </div>
                        <Link to="/products" className="section-link">
                            View All Products <FaArrowRight />
                        </Link>
                    </div>

                    {products.length > 0 ? (
                        <div className="featured-grid">
                            {products.map((item) => (
                                <div className="featured-card" key={item._id}>
                                    <Link to="/products" className="featured-img-wrap">
                                        <img
                                            src={item.productImage?.[0]?.image}
                                            alt={item.productName}
                                        />
                                        {item.productCategory?.categoryName && (
                                            <span className="featured-cat-badge">
                                                {item.productCategory.categoryName}
                                            </span>
                                        )}
                                    </Link>
                                    <div className="featured-body">
                                        <h3>{item.productName}</h3>
                                        <p className="featured-desc">{item.productDesc}</p>
                                        <div className="featured-footer">
                                            <span className="featured-price">₹{item.productPrice}</span>
                                            <button
                                                type="button"
                                                className={`featured-cart-btn ${addedId === item._id ? 'added' : ''}`}
                                                onClick={() => addToCart(item)}
                                            >
                                                <FaShoppingCart />
                                                <span>{addedId === item._id ? 'Added!' : 'Add'}</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="home-empty-products">
                            <p>Products will appear here once added to the store.</p>
                            <Link to="/products" className="hero-primary-btn">Go to Products</Link>
                        </div>
                    )}
                </section>

                {/* Promo Banner */}
                <section className="home-section">
                    <div className="promo-banner">
                        <div>
                            <span className="hero-badge">Limited Time Offer</span>
                            <h2>Upgrade Your Style & Tech Today</h2>
                            <p>Explore our complete catalog with instant Razorpay checkout and doorstep delivery.</p>
                        </div>
                        <Link to="/products" className="promo-cta">
                            Browse Store <FaArrowRight />
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default Home
