import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Auth from './pages/Auth'
import CartPage from './pages/CartPage'
import Orders from './pages/Orders'
import Contact from './pages/Contact'
import Complaint from './pages/Complaint'
import ChatBot from './components/ChatBot'

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/complaint" element={<Complaint />} />
        </Routes>
      </main>
      <Footer />
      <ChatBot />
    </div>
  )
}

export default App
