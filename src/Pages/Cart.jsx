import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/InfoPages.css'

const Cart = () => {
    const [items, setItems] = useState([])

    useEffect(() => {
        try {
            setItems(JSON.parse(localStorage.getItem('cart') || '[]'))
        } catch {
            setItems([])
        }
    }, [])

    const remove = (id) => {
        const next = items.filter(item => item._id !== id)
        setItems(next)
        localStorage.setItem('cart', JSON.stringify(next))
        window.dispatchEvent(new Event('cart-updated'))
    }

    const clearCart = () => {
        setItems([])
        localStorage.removeItem('cart')
        window.dispatchEvent(new Event('cart-updated'))
    }

    const total = items.reduce((sum, item) => sum + Number(item.productPrice || 0), 0)

    return (
        <>
            <Header />
            <main className="info-page cart-page">
                <h1>My Cart</h1>
                {items.length === 0 ? (
                    <>
                        <p>Your cart is empty.</p>
                        <Link to="/products">Continue Shopping</Link>
                    </>
                ) : (
                    <>
                        {items.map(item => (
                            <div className="order-row" key={item._id}>
                                <img src={item.productImage?.[0]?.image} alt={item.productName || ''} />
                                <div>
                                    <b>{item.productName}</b>
                                    <p>₹{item.productPrice}</p>
                                </div>
                                <button onClick={() => remove(item._id)}>Remove</button>
                            </div>
                        ))}
                        <h3>Total: ₹{total}</h3>
                        <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
                            <Link to="/products">Proceed to Buy on Store</Link>
                            <button
                                onClick={clearCart}
                                style={{ padding: '10px 18px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer', fontWeight: 600 }}
                            >
                                Clear Cart
                            </button>
                        </div>
                    </>
                )}
            </main>
            <Footer />
        </>
    )
}

export default Cart
