import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="page-page">
      <div className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </div>

      <div className="container page-content">
        <div className="contact-grid">
          <div className="contact-info" data-aos="fade-right">
            <h2>Get in Touch</h2>
            <p>Have a question, feedback, or just want to say hello? Reach out to us!</p>
            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-icon"><FiMail /></div>
                <div>
                  <h4>Email</h4>
                  <p>support@foodhub.com</p>
                </div>
              </div>
              <div className="contact-detail">
                <div className="contact-icon"><FiPhone /></div>
                <div>
                  <h4>Phone</h4>
                  <p>1-800-FOOD-HUB</p>
                </div>
              </div>
              <div className="contact-detail">
                <div className="contact-icon"><FiMapPin /></div>
                <div>
                  <h4>Address</h4>
                  <p>123 Food Street, NYC 10001</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper" data-aos="fade-left">
            {sent ? (
              <div className="success-message">
                <FiCheckCircle size={48} />
                <h3>Message Sent!</h3>
                <p>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h2>Send a Message</h2>
                <div className="form-row">
                  <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
                  <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
                </div>
                <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />
                <textarea name="message" placeholder="Your Message" rows="5" value={form.message} onChange={handleChange} required />
                <button type="submit" className="auth-btn"><FiSend /> Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
