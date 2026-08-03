import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you within 48 hours.');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-du-navy to-primary-800 text-white py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Mail size={40} className="mx-auto mb-4 opacity-90" />
          <h1 className="text-4xl font-extrabold mb-3">Get in Touch</h1>
          <p className="text-white/70 text-lg">Have questions? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact info */}
            <div className="space-y-6">
              {[
                { icon: Mail,    title: 'Email',   value: 'support@campusreconnect.ruet.ac.bd' },
                { icon: MapPin,  title: 'Address', value: 'Rajshahi University of Engineering and Technology, Rajshahi , Bangladesh' },
                { icon: Phone,   title: 'Phone',   value: '+880 2 9661900' },
              ].map(({ icon: Icon, title, value }) => (
                <div key={title} className="card p-5 flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-primary-700 dark:text-primary-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-2 card p-7">
              {submitted ? (
                <div className="flex flex-col items-center gap-4 py-12 text-center">
                  <CheckCircle2 size={48} className="text-green-500" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Message Sent!</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">We'll respond to your query within 48 business hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-secondary mt-2">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Send us a message</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Your Name</label>
                      <input className="input" placeholder="Dr. / Mr. / Ms. Full Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
                    </div>
                    <div>
                      <label className="label">Email Address</label>
                      <input className="input" type="email" placeholder="you@ruet.ac.bd" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
                    </div>
                  </div>
                  <div>
                    <label className="label">Subject</label>
                    <input className="input" placeholder="How can we help?" value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} required />
                  </div>
                  <div>
                    <label className="label">Message</label>
                    <textarea className="input min-h-[140px] resize-y" placeholder="Describe your issue or question in detail…" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} required />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center gap-2"><Send size={16} /> Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
