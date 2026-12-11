import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/InfoPages.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const Orders = () => {
    const [orders, setOrders] = useState([])
    const [error, setError] = useState('')
    useEffect(() => {
        const token = sessionStorage.getItem('token')
        if (!token) { setError('Please login to view your orders.'); return }
        axios.get(`${API}/api/order/my-orders`, { headers: { Authorization: token } })
            .then(res => setOrders(res.data.orders || []))
            .catch(err => setError(err.response?.data?.message || 'Unable to load orders'))
    }, [])
    return <><Header /><main className="info-page orders-page"><h1>My Orders</h1>{error && <p>{error}</p>}{orders.length === 0 && !error && <p>No orders found.</p>}{orders.map(order => <div className="order-row" key={order._id}><div><b>{order.productId?.productName || 'Product'}</b><p>Order date: {new Date(order.createdAt).toLocaleDateString()}</p></div><div>₹{order.totalAmount}</div><span>{order.status}</span></div>)}</main><Footer /></>
}
export default Orders
