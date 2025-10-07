'use client';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    const mailtoLink = `mailto:q.rafidibrahim@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      value: "q.rafidibrahim@gmail.com",
      href: "mailto:q.rafidibrahim@gmail.com",
      description: "Drop me a line anytime"
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "linkedin.com/in/quazirafidibrahim",
      href: "https://linkedin.com/in/quazirafidibrahim",
      description: "Let's connect professionally"
    },
    {
      icon: "🐙",
      title: "GitHub",
      value: "github.com/quazirafidibrahim",
      href: "https://github.com/quazirafidibrahim",
      description: "Check out my code"
    },
    {
      icon: "🌍",
      title: "Location",
      value: "Markham, Ontario",
      href: "#",
      description: "Based in the GTA"
    },
    {
      icon: "🌐",
      title: "Website",
      value: "rafidibrahim.com",
      href: "https://rafidibrahim.com",
      description: "Visit my portfolio"
    }
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full transform translate-x-1/2 translate-y-1/2 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-2 text-blue-600 font-medium">
            <div className="w-8 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800"></div>
            <span>Let&apos;s Connect</span>
            <div className="w-8 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800"></div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800">
            Let&apos;s Collaborate
            <span className="block gradient-text">Together</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Interested in integrations, automation, or mentorship? Let&apos;s connect and build something impactful.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-xl hover-lift">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Send me a message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 outline-none transition-all duration-200"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 outline-none transition-all duration-200"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 outline-none transition-all duration-200"
                  placeholder="What&apos;s this about?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 outline-none transition-all duration-200 resize-none"
                  placeholder="Tell me about your project, idea, or just say hello..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Send Message 🚀
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact methods */}
            <div className="grid gap-6">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : '_self'}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="group bg-white rounded-2xl p-6 shadow-xl hover-lift transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-slate-800 group-hover:gradient-text transition-all duration-300">
                        {method.title}
                      </h4>
                      <p className="text-blue-600 font-medium">{method.value}</p>
                      <p className="text-sm text-slate-500">{method.description}</p>
                    </div>
                    <div className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-xl hover-lift">
              <h3 className="text-2xl font-bold mb-4">🚀 Current Availability</h3>
              <div className="space-y-3 text-indigo-100">
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span>Available for new projects</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span>Open to consulting opportunities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span>Interested in technical partnerships</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-indigo-400">
                <p className="text-sm text-indigo-100">
                  <strong>Response time:</strong> Usually within 24 hours
                </p>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover-lift">
              <div className="text-center">
                <div className="text-4xl mb-4">💭</div>
                <blockquote className="text-lg text-slate-600 italic leading-relaxed">
                  &ldquo;Great software is built by teams who communicate well, plan thoughtfully, and execute with passion.&rdquo;
                </blockquote>
                <div className="mt-4 text-sm font-semibold gradient-text">
                  — Let&apos;s build something great together
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
