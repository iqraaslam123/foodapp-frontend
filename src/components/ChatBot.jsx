import { useState, useRef, useEffect } from 'react';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';
import robotIcon from '../assets/robot.png';

const responses = [
  { keywords: ['menu', 'food', 'eat', 'hungry'], reply: 'We have Pizza, Burgers, Sushi, Desserts, Drinks, and Indian dishes! Browse our Home page to see the full menu.' },
  { keywords: ['order', 'track', 'status'], reply: 'You can track your orders on the Orders page. Each order shows its current status: pending → confirmed → preparing → ready → delivered.' },
  { keywords: ['delivery', 'time', 'arrive', 'wait'], reply: 'Delivery usually takes 30-45 minutes. You\'ll get a notification when your order is ready and out for delivery!' },
  { keywords: ['price', 'cost', 'pay', 'payment'], reply: 'All prices are listed in USD on each food item. We have options from $3.49 to $18.99. Delivery fee is $2.99.' },
  { keywords: ['register', 'sign up', 'account', 'login'], reply: 'Click the Login button in the navbar to create an account or sign in. You need an account to place orders.' },
  { keywords: ['cancel', 'change', 'modify'], reply: 'Orders can be modified while in "pending" status. Once confirmed, changes may not be possible. Contact support for help.' },
  { keywords: ['special', 'deal', 'offer', 'discount'], reply: 'Check our featured dishes section on the home page for special deals! We regularly update our offerings.' },
  { keywords: ['contact', 'support', 'help', 'complaint'], reply: 'You can reach us through the Contact page or file a complaint on the Complaint page. We\'re here to help!' },
  { keywords: ['rating', 'review', 'quality'], reply: 'Our food items are highly rated by customers, with most items scoring 4.5 stars and above!' },
  { keywords: ['ingredients', 'allergy', 'vegan', 'vegetarian'], reply: 'Each food item description includes key ingredients. For specific dietary concerns, please contact the restaurant directly.' },
];

const fallback = "I'm here to help with menu, orders, delivery, and more! Try asking about our menu, how to order, or delivery times.";

const quickReplies = ['Show me the menu', 'How to order?', 'Delivery time', 'Open a account'];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I\'m FoodBot 🍔 How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [showQuick, setShowQuick] = useState(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getReply = (msg) => {
    const lower = msg.toLowerCase();
    for (const item of responses) {
      if (item.keywords.some((k) => lower.includes(k))) return item.reply;
    }
    return fallback;
  };

  const handleSend = (text) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages((prev) => [...prev, { from: 'user', text: msg }]);
    setShowQuick(false);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: 'bot', text: getReply(msg) }]);
      setShowQuick(true);
    }, 500);
    setInput('');
  };

  return (
    <>
      <button className={`chatbot-toggle ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <img src={robotIcon} alt="Chat" className="chatbot-toggle-icon bouncing" style={{ width: '80px', height: '60px' }} />}
      </button>

      <div className={`chatbot-window ${open ? 'open' : ''}`}>
        <div className="chatbot-header">
          <img src={robotIcon} alt="FoodBot" className="chatbot-header-icon" />
          <span>FoodBot Assistant</span>
        </div>
        <div className="chatbot-body">
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.from}`}>
              {m.text}
            </div>
          ))}
          {showQuick && messages.length < 4 && (
            <div className="quick-replies">
              {quickReplies.map((q, i) => (
                <button key={i} className="quick-btn" onClick={() => handleSend(q)}>{q}</button>
              ))}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className="chatbot-footer">
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..." />
          <button className="chat-send" onClick={() => handleSend()}><FiSend /></button>
        </div>
      </div>
    </>
  );
}
