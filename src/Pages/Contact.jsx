import React, { useState } from 'react'
import axios from 'axios'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/InfoPages.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
    const [loading, setLoading] = useState(false)
    const change = e => setForm({ ...form, [e.target.name]: e.target.value })
    const submit = async e => {
        e.preventDefault()
        try {
            setLoading(true)
            const res = await axios.post(`${API}/api/contact/add`, form)
            alert(res.data.message || 'Message sent successfully')
            setForm({ name: '', email: '', phone: '', subject: '', message: '' })
        } catch (error) { alert(error.response?.data?.message || 'Unable to send message') }
        finally { setLoading(false) }
    }
    return <><Header /><main className="info-page"><section className="info-hero"><h1>Contact Us</h1><p>We would love to hear from you. Feel free to contact us anytime.</p></section><section className="contact-content"><form onSubmit={submit}><h2>Get In Touch With Us</h2><label>Name<input name="name" value={form.name} onChange={change} required /></label><label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label><label>Phone<input name="phone" value={form.phone} onChange={change} /></label><label>Subject<input name="subject" value={form.subject} onChange={change} /></label><label>Message<textarea name="message" rows="5" value={form.message} onChange={change} required /></label><button disabled={loading}>{loading ? 'Sending...' : 'Send Message'}</button></form></section></main><Footer /></>
}
export default Contact
