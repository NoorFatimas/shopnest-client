import React, { useState } from 'react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-3">
            Get in Touch
          </p>
          <h1 className="text-3xl font-bold text-black">Contact Us</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* Contact Info */}
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-black mb-8">
              Our Information
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">📍</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Address</p>
                  <p className="text-sm text-black"> Fashion Street</p>
                  <p className="text-sm text-gray-500">Gulberg III, Lahore, Pakistan</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">📞</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Phone</p>
                  <a href="tel:+923430470876"
                    className="text-sm text-black hover:text-gray-600 transition">
                    +92 343 047 0876
                  </a>
                  <p className="text-xs text-gray-400 mt-0.5">Mon–Sat, 9am–6pm</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">✉️</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Email</p>
                  <a href="mailto:support@shopnest.pk"
                    className="text-sm text-black hover:text-gray-600 transition">
                    support@shopnest.pk
                  </a>
                  <p className="text-xs text-gray-400 mt-0.5">We reply within 24 hours</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">💬</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">WhatsApp</p>
                  <a href="https://wa.me/923430470876" target="_blank" rel="noreferrer"
                    className="text-sm text-black hover:text-gray-600 transition">
                    +92 343 047 0876
                  </a>
                  <p className="text-xs text-gray-400 mt-0.5">Quick responses on WhatsApp</p>
                </div>
              </div>
            </div>

            {/* Store Hours */}
            <div className="mt-10 border border-gray-100 p-6">
              <h3 className="text-xs uppercase tracking-[0.3em] font-semibold text-black mb-4">
                Store Hours
              </h3>
              <div className="space-y-2">
                {[
                  { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
                  { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
                  { day: 'Sunday', time: 'Closed' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-500">{item.day}</span>
                    <span className={item.time === 'Closed' ? 'text-red-400' : 'text-black'}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-black mb-8">
              Send a Message
            </h2>

            {sent ? (
              <div className="border border-gray-200 p-8 text-center">
                <p className="text-2xl mb-3">✓</p>
                <p className="text-sm uppercase tracking-widest text-black font-semibold mb-2">
                  Message Sent!
                </p>
                <p className="text-sm text-gray-400">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-xs uppercase tracking-widest underline text-gray-400 hover:text-black"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black transition"
                    rows="6"
                    placeholder="How can we help you?"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-black text-white py-4 text-xs uppercase tracking-widest hover:bg-gray-800 transition"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;