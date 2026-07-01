import { useState } from 'react';
import { FiAlertTriangle, FiSend, FiCheckCircle } from 'react-icons/fi';

export default function Complaint() {
  const [form, setForm] = useState({ name: '', email: '', orderId: '', issue: '', description: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', orderId: '', issue: '', description: '' });
    }, 3000);
  };

  return (
    <div className="page-page">
      <div className="page-hero complaint-hero">
        <div className="container">
          <h1>File a Complaint</h1>
          <p>We take your concerns seriously and will resolve them promptly.</p>
        </div>
      </div>

      <div className="container page-content">
        <div className="complaint-layout">
          <div className="complaint-info" data-aos="fade-right">
            <FiAlertTriangle size={40} className="complaint-icon" />
            <h2>How We Handle Complaints</h2>
            <div className="complaint-steps">
              <div className="step">
                <span className="step-num">1</span>
                <div>
                  <h4>Submit</h4>
                  <p>Fill out the form with details about your issue</p>
                </div>
              </div>
              <div className="step">
                <span className="step-num">2</span>
                <div>
                  <h4>Review</h4>
                  <p>Our team reviews your complaint within 24 hours</p>
                </div>
              </div>
              <div className="step">
                <span className="step-num">3</span>
                <div>
                  <h4>Resolution</h4>
                  <p>We work to resolve your issue as quickly as possible</p>
                </div>
              </div>
              <div className="step">
                <span className="step-num">4</span>
                <div>
                  <h4>Follow-up</h4>
                  <p>We follow up to ensure you're satisfied</p>
                </div>
              </div>
            </div>
          </div>

          <div className="complaint-form-wrapper" data-aos="fade-left">
            {sent ? (
              <div className="success-message">
                <FiCheckCircle size={48} />
                <h3>Complaint Submitted!</h3>
                <p>We'll review and get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="complaint-form">
                <h2>Submit a Complaint</h2>
                <div className="form-row">
                  <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
                  <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
                </div>
                <input type="text" name="orderId" placeholder="Order ID (if applicable)" value={form.orderId} onChange={handleChange} />
                <select name="issue" value={form.issue} onChange={handleChange} required>
                  <option value="">Select Issue Type</option>
                  <option value="delivery">Delivery Issue</option>
                  <option value="quality">Food Quality</option>
                  <option value="missing">Missing Items</option>
                  <option value="billing">Billing Problem</option>
                  <option value="other">Other</option>
                </select>
                <textarea name="description" placeholder="Describe your issue in detail" rows="5" value={form.description} onChange={handleChange} required />
                <button type="submit" className="auth-btn"><FiSend /> Submit Complaint</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
