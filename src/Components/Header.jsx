import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaShoppingBag, FaShoppingCart, FaUser } from 'react-icons/fa'
import '../Components/CSS/Header.css'

const Header = () => {
    const [token, setToken] = useState(null)
    const [menuOpen, setMenuOpen] = useState(false)
    const [cartCount, setCartCount] = useState(0)
    const location = useLocation()

    useEffect(() => {
        setToken(sessionStorage.getItem('token'))
        const updateCart = () => {
            try {
                const cart = JSON.parse(localStorage.getItem('cart') || '[]')
                setCartCount(Array.isArray(cart) ? cart.length : 0)
            } catch {
                setCartCount(0)
            }
        }
        updateCart()
        window.addEventListener('storage', updateCart)
        window.addEventListener('cart-updated', updateCart)
        return () => {
            window.removeEventListener('storage', updateCart)
            window.removeEventListener('cart-updated', updateCart)
        }
    }, [location.pathname])

    const isActive = (path) => location.pathname === path ? 'nav-active' : ''

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <span className="logo-badge"><FaShoppingBag /></span>
                    <span>FreshPic</span>
                </Link>

                <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>
                    <Link to="/" className={isActive('/')} onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/products" className={location.pathname.startsWith('/product') ? 'nav-active' : ''} onClick={() => setMenuOpen(false)}>Products</Link>
                    <Link to="/orders" className={isActive('/orders')} onClick={() => setMenuOpen(false)}>Orders</Link>
                    <Link to="/about" className={isActive('/about')} onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/contact" className={isActive('/contact')} onClick={() => setMenuOpen(false)}>Contact</Link>

                    <div className="mobile-buttons">
                        <Link to="/cart" className="login-btn" onClick={() => setMenuOpen(false)}>Cart ({cartCount})</Link>
                        {token ? (
                            <Link to="/profile" className="signup-btn" onClick={() => setMenuOpen(false)}>Profile</Link>
                        ) : (
                            <>
                                <Link to="/login" className="login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
                                <Link to="/signup" className="signup-btn" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                            </>
                        )}
                    </div>
                </nav>

                <div className="header-buttons">
                    <Link to="/cart" className="cart-pill" aria-label="Shopping Cart">
                        <FaShoppingCart />
                        <span>Cart</span>
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </Link>

                    {token ? (
                        <Link to="/profile" className="profile-btn" aria-label="User Profile">
                            <FaUser /> <span>Profile</span>
                        </Link>
                    ) : (
                        <>
                            <Link to="/login" className="login-btn">Login</Link>
                            <Link to="/signup" className="signup-btn">Sign Up</Link>
                        </>
                    )}
                </div>

                <button
                    className="menu-icon"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>
        </header>
    )
}

export default Header
