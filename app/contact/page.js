'use client';

import { useState } from 'react';
import AnimatedFade from '@/components/AnimatedFade';
import AnimatedStagger from '@/components/AnimatedStagger';
import Button from '@/components/Button';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle2,
  AlertCircle,
  Upload,
  ChevronDown,
  MessageSquare,
  User,
  Calendar,
  Sparkles
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    service: '',
    message: '',
    consent: false,
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [expandedFaq, setExpandedFaq] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    if (!formData.consent) {
      newErrors.consent = 'You must agree to be contacted';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Simulate API call with setTimeout (demo only)
    setFormStatus({
      submitted: false,
      error: false,
      message: 'Sending...',
    });

    setTimeout(() => {
      setFormStatus({
        submitted: true,
        error: false,
        message: 'Thank you for your inquiry! We will contact you within 24 hours.',
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        service: '',
        message: '',
        consent: false,
      });
    }, 1500);
  };

  const faqs = [
    {
      question: 'How long does a typical landscape project take?',
      answer: 'Project timelines vary based on scope, but most residential projects take 2-6 weeks from design approval to completion. We provide detailed timelines during your consultation.',
    },
    {
      question: 'Do you offer free consultations?',
      answer: 'Yes! We provide complimentary on-site consultations to discuss your vision and provide initial recommendations. No obligations attached.',
    },
    {
      question: 'Are you licensed and insured?',
      answer: 'Absolutely. We are fully licensed, bonded, and insured for your peace of mind. All our certifications are up to date and available upon request.',
    },
    {
      question: 'What areas do you service?',
      answer: 'We primarily serve the Portland metro area and surrounding communities within a 50-mile radius. Contact us to verify if we serve your location.',
    },
    {
      question: 'Do you provide maintenance services?',
      answer: 'Yes, we offer comprehensive maintenance packages including seasonal cleanups, pruning, fertilization, and irrigation system maintenance.',
    },
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      detail: '(503) 555-0123',
      link: 'tel:+15035550123',
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'info@greenscapespro.com',
      link: 'mailto:info@greenscapespro.com',
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      icon: MapPin,
      title: 'Address',
      detail: '123 Garden Lane, Portland, OR 97201',
      link: 'https://maps.google.com',
      color: 'text-red-500',
      bg: 'bg-red-50 dark:bg-red-900/20',
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 lg:py-32 bg-gradient-to-br from-primary via-primary-dark to-primary text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <AnimatedFade className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm font-medium">
              <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>We'd Love to Hear From You</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 px-4">
              Get in Touch
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto opacity-90 leading-relaxed px-4">
              Ready to transform your outdoor space? Let's start the conversation.
            </p>
          </AnimatedFade>
        </div>
      </section>

    

      {/* Main Contact Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2">
              <AnimatedFade>
                <div className="lg:sticky lg:top-24">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-6 sm:mb-8">
                    Contact Information
                  </h2>

                  <div className="space-y-6 sm:space-y-8 mb-8">
                    {/* Business Hours */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-semibold text-lg">Business Hours</h3>
                      </div>
                      <div className="space-y-2 text-sm sm:text-base text-text-light dark:text-muted">
                        <p className="flex justify-between">
                          <span>Monday - Friday</span>
                          <span className="font-semibold">8:00 AM - 6:00 PM</span>
                        </p>
                        <p className="flex justify-between">
                          <span>Saturday</span>
                          <span className="font-semibold">9:00 AM - 3:00 PM</span>
                        </p>
                        <p className="flex justify-between">
                          <span>Sunday</span>
                          <span className="font-semibold">Closed</span>
                        </p>
                      </div>
                    </div>

                    {/* Why Choose Us */}
                    <div>
                      <h3 className="font-semibold text-lg mb-4">Why Choose Us?</h3>
                      <ul className="space-y-3">
                        {[
                          'Free initial consultation',
                          '24-hour response time',
                          'Licensed & insured',
                          '15+ years experience',
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-sm sm:text-base">
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Map Placeholder */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg group">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 flex flex-col items-center justify-center p-6 text-center">
                      <MapPin className="w-12 h-12 text-gray-600 dark:text-gray-400 mb-3" />
                      <p className="text-gray-700 dark:text-gray-300 font-semibold mb-2">
                        Interactive Map
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Integrate Google Maps or Mapbox here
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedFade>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <AnimatedFade>
                <div className="bg-background-light dark:bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-10 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3 mb-6 sm:mb-8">
                    <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                      <Send className="w-6 h-6 text-accent" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold">
                      Send Us a Message
                    </h2>
                  </div>

                  {formStatus.message && (
                    <div
                      className={`mb-6 p-4 rounded-xl border-2 flex items-start gap-3 ${
                        formStatus.error
                          ? 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200'
                          : 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200'
                      }`}
                      role="alert"
                    >
                      {formStatus.error ? (
                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      )}
                      <p>{formStatus.message}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block font-semibold mb-2 text-sm sm:text-base flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className={`w-full px-4 py-3 rounded-xl border-2 ${
                            errors.name
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary'
                          } focus:outline-none focus:ring-2 dark:bg-gray-700 transition-colors`}
                          aria-invalid={errors.name ? 'true' : 'false'}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="name-error" className="text-red-500 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block font-semibold mb-2 text-sm sm:text-base flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={`w-full px-4 py-3 rounded-xl border-2 ${
                            errors.email
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary'
                          } focus:outline-none focus:ring-2 dark:bg-gray-700 transition-colors`}
                          aria-invalid={errors.email ? 'true' : 'false'}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="email-error" className="text-red-500 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block font-semibold mb-2 text-sm sm:text-base flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(503) 555-0123"
                          className={`w-full px-4 py-3 rounded-xl border-2 ${
                            errors.phone
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary'
                          } focus:outline-none focus:ring-2 dark:bg-gray-700 transition-colors`}
                          aria-invalid={errors.phone ? 'true' : 'false'}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                        />
                        {errors.phone && (
                          <p id="phone-error" className="text-red-500 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Service Interest */}
                      <div>
                        <label htmlFor="service" className="block font-semibold mb-2 text-sm sm:text-base flex items-center gap-2">
                          <Sparkles className="w-4 h-4" />
                          Service Interest <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border-2 ${
                            errors.service
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary'
                          } focus:outline-none focus:ring-2 dark:bg-gray-700 transition-colors`}
                          aria-invalid={errors.service ? 'true' : 'false'}
                          aria-describedby={errors.service ? 'service-error' : undefined}
                        >
                          <option value="">Select a service...</option>
                          <option value="landscape-design">Landscape Design</option>
                          <option value="installation">Landscape Installation</option>
                          <option value="hardscaping">Hardscaping & Patios</option>
                          <option value="irrigation">Irrigation Systems</option>
                          <option value="lighting">Outdoor Lighting</option>
                          <option value="maintenance">Garden Maintenance</option>
                          <option value="consultation">Free Consultation</option>
                        </select>
                        {errors.service && (
                          <p id="service-error" className="text-red-500 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.service}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label htmlFor="address" className="block font-semibold mb-2 text-sm sm:text-base flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Project Address <span className="text-gray-500 text-sm font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="123 Main St, Portland, OR"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary focus:outline-none focus:ring-2 dark:bg-gray-700 transition-colors"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block font-semibold mb-2 text-sm sm:text-base flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Tell us about your project..."
                        className={`w-full px-4 py-3 rounded-xl border-2 ${
                          errors.message
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary'
                        } focus:outline-none focus:ring-2 dark:bg-gray-700 transition-colors resize-none`}
                        aria-invalid={errors.message ? 'true' : 'false'}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className="text-red-500 text-sm mt-2 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* File Upload Simulation */}
                    <div>
                      <label className="block font-semibold mb-2 text-sm sm:text-base flex items-center gap-2">
                        <Upload className="w-4 h-4" />
                        Attach Photos <span className="text-gray-500 text-sm font-normal">(Optional)</span>
                      </label>
                      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer group">
                        <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400 group-hover:text-primary transition-colors" />
                        <p className="text-text-light dark:text-muted mb-1">
                          Drag and drop files here or click to browse
                        </p>
                        <p className="text-xs text-text-light dark:text-muted">
                          Demo only - File upload not implemented
                        </p>
                      </div>
                    </div>

                    {/* Consent Checkbox */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          className="mt-1 w-5 h-5 text-primary border-2 border-gray-300 rounded focus:ring-2 focus:ring-primary cursor-pointer"
                          aria-invalid={errors.consent ? 'true' : 'false'}
                          aria-describedby={errors.consent ? 'consent-error' : undefined}
                        />
                        <span className="text-sm sm:text-base text-text-light dark:text-muted group-hover:text-text dark:group-hover:text-white transition-colors">
                          I consent to being contacted by GreenScapes Pro regarding my inquiry. <span className="text-red-500">*</span>
                        </span>
                      </label>
                      {errors.consent && (
                        <p id="consent-error" className="text-red-500 text-sm mt-2 flex items-center gap-1 ml-8">
                          <AlertCircle className="w-4 h-4" />
                          {errors.consent}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full group bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/50 hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      <span>Send Message</span>
                    </button>
                  </form>
                </div>
              </AnimatedFade>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Modern Accordion */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background-light dark:bg-background-dark">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-primary/10 border border-primary/20 rounded-full text-xs sm:text-sm font-medium text-primary">
              <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>FAQ</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 sm:mb-6 px-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base sm:text-lg text-text-light dark:text-muted px-4">
              Find answers to common questions about our services
            </p>
          </AnimatedFade>

          <AnimatedStagger className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  aria-expanded={expandedFaq === idx}
                >
                  <h3 className="text-base sm:text-lg font-semibold pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-primary transition-transform duration-300 ${
                      expandedFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedFaq === idx ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-6 text-sm sm:text-base text-text-light dark:text-muted leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedStagger>
        </div>
      </section>
    </div>
  );
}
