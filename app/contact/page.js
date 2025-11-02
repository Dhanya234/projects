'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Contact Us
          </div>
          <div className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We'd love to hear from you. Get in touch with us for reservations, inquiries, or feedback.
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Get in Touch
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Address</div>
                  <div className="text-gray-600 dark:text-gray-300">
                    123 Bistro Street<br />
                    Downtown District<br />
                    City, State 12345
                  </div>
                </div>

                <div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Phone</div>
                  <div className="text-gray-600 dark:text-gray-300">(555) 123-4567</div>
                </div>

                <div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Email</div>
                  <div className="text-gray-600 dark:text-gray-300">info@restanbistro.com</div>
                </div>

                <div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Hours</div>
                  <div className="text-gray-600 dark:text-gray-300">
                    <div>Monday - Thursday: 5:00 PM - 10:00 PM</div>
                    <div>Friday - Saturday: 5:00 PM - 11:00 PM</div>
                    <div>Sunday: 4:00 PM - 9:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Send us a Message
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <div className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <div className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <div className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <div className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer text-center"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}