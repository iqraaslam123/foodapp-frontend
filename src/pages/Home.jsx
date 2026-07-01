import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import FoodCard from '../components/FoodCard';
import { FiSearch, FiChevronRight, FiChevronLeft, FiStar } from 'react-icons/fi';

const carouselItems = [
  { name: 'Margherita Pizza', desc: 'Classic cheese pizza with fresh basil', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600', category: 'Pizza' },
  { name: 'Classic Burger', desc: 'Beef patty with lettuce, tomato, and cheese', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', category: 'Burger' },
  { name: 'California Roll', desc: 'Fresh sushi roll with crab and avocado', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600', category: 'Sushi' },
  { name: 'Chocolate Lava Cake', desc: 'Warm chocolate cake with molten center', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600', category: 'Dessert' },
];

const typingTexts = [
  'Delicious Food Delivered to Your Door',
  'Taste the Best Meals in Town',
  'Your Favorites, Just a Click Away',
];

const testimonials = [
  { name: 'Sarah Johnson', role: 'Food Lover', text: 'Absolutely amazing food! The delivery was super fast and the burgers were still hot. Will definitely order again!', rating: 5, avatar: 'S' },
  { name: 'Michael Chen', role: 'Regular Customer', text: 'Best pizza in town. I order at least twice a week and the quality is always consistent. Highly recommended!', rating: 5, avatar: 'M' },
  { name: 'Emily Davis', role: 'Verified Buyer', text: 'The sushi rolls are incredibly fresh. Finally found a place that delivers quality Japanese food right to my door.', rating: 4, avatar: 'E' },
  { name: 'David Wilson', role: 'Food Blogger', text: 'From appetizers to desserts, everything is top-notch. The chocolate lava cake is a must-try!', rating: 5, avatar: 'D' },
];

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [typingText, setTypingText] = useState('');
  const [typingIdx, setTypingIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const foodGridRef = useRef(null);
  const searchTimeout = useRef(null);

  useEffect(() => {
    axios.get('/api/foods')
      .then(({ data }) => setFoods(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (carouselItems.length <= 1) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const currentText = typingTexts[typingIdx];
    let timeout;

    if (!deleting) {
      if (charIdx < currentText.length) {
        timeout = setTimeout(() => {
          setTypingText(currentText.slice(0, charIdx + 1));
          setCharIdx(charIdx + 1);
        }, 80);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setTypingText(currentText.slice(0, charIdx - 1));
          setCharIdx(charIdx - 1);
        }, 40);
      } else {
        setDeleting(false);
        setTypingIdx((prev) => (prev + 1) % typingTexts.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, typingIdx]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = useCallback((value) => {
    setSearch(value);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      if (value && foodGridRef.current) {
        const y = foodGridRef.current.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 300);
  }, []);

  const categories = ['All', ...new Set(foods.map((f) => f.category))];
  const filtered = foods.filter((f) => {
    const matchCategory = category === 'All' || f.category === category;
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const nextSlide = () => setCarouselIndex((prev) => (prev + 1) % carouselItems.length);
  const prevSlide = () => setCarouselIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);

  return (
    <div className="home">
      <div className="animated-bg">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
        <div className="particle p5"></div>
        <div className="particle p6"></div>
      </div>

      <section className="hero" data-aos="fade-down">
        <div className="container hero-content">
          <h1>
            <span className="typing-text">{typingText}</span>
            <span className="typing-cursor">|</span>
          </h1>
          <p>Order your favorite meals from the best restaurants near you</p>
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input type="text" placeholder="Search for food..." value={search} onChange={(e) => handleSearch(e.target.value)} />
          </div>
        </div>
      </section>

      {foods.length > 0 && (
        <section className="carousel-section" data-aos="fade-up">
          <div className="container">
            <h2 className="section-title">Featured Dishes</h2>
            <div className="carousel">
              <button className="carousel-btn carousel-prev" onClick={prevSlide}><FiChevronLeft /></button>
              <div className="carousel-track">
                {carouselItems.map((item, i) => (
                  <div key={i} className={`carousel-slide ${i === carouselIndex ? 'active' : ''}`}
                    style={{ transform: `translateX(${(i - carouselIndex) * 100}%)` }}>
                    <img src={item.image} alt={item.name} />
                    <div className="carousel-overlay">
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
                      <span className="carousel-category">{item.category}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="carousel-btn carousel-next" onClick={nextSlide}><FiChevronRight /></button>
              <div className="carousel-dots">
                {carouselItems.map((_, i) => (
                  <span key={i} className={`dot ${i === carouselIndex ? 'active' : ''}`} onClick={() => setCarouselIndex(i)} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="stats-section" data-aos="fade-up">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">25+</span>
              <span className="stat-label">Food Items</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">9</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">4.8</span>
              <span className="stat-label">Avg Rating</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">2K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container" ref={foodGridRef}>
        <div className="category-tabs" data-aos="fade-up">
          {categories.map((cat) => (
            <button key={cat} className={`category-tab ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
              {cat} {cat === category && <FiChevronRight />}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading delicious foods...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="loading">No foods found</div>
        ) : (
          <div className="food-grid" id="food-grid">
            {filtered.map((food, i) => (
              <FoodCard key={food._id} food={food} index={i} />
            ))}
          </div>
        )}
      </section>

      <section className="testimonials-section" data-aos="fade-up">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-carousel">
            {testimonials.map((t, i) => (
              <div key={i} className={`testimonial-card ${i === testimonialIdx ? 'active' : ''}`}
                style={{ transform: `translateX(${(i - testimonialIdx) * 100}%)` }}>
                <div className="testimonial-avatar">{t.avatar}</div>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, s) => (
                    <FiStar key={s} className={`star ${s < t.rating ? 'filled' : ''}`} />
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <h4 className="testimonial-name">{t.name}</h4>
                <span className="testimonial-role">{t.role}</span>
              </div>
            ))}
            <div className="testimonial-dots">
              {testimonials.map((_, i) => (
                <span key={i} className={`dot ${i === testimonialIdx ? 'active' : ''}`} onClick={() => setTestimonialIdx(i)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" data-aos="fade-up">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Order?</h2>
            <p>Join thousands of satisfied customers and get delicious food delivered to your door</p>
            <a href="/auth" className="cta-btn">Get Started <FiChevronRight /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
