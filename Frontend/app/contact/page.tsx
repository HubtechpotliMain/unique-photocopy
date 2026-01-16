'use client';

import { useState } from 'react';
import Navigation from '../../components/navigation';
import Footer from '../../components/footer';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, Printer, CheckCircle, X, Zap, Star, FileText } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    service: '',
    message: ''
  });
  
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      details: ['9045336253'],
      color: 'cyan'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['uniquenet77@gmail.com'],
      color: 'blue'
    },
    {
      icon: MapPin,
      title: 'Our Location',
      details: ['52, Avas Vikas Colony, Jail Road, Near Bijali Ghar, Aligarh-202001'],
      color: 'purple'
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      details: ['Mon-Sat: 10:30 AM - 8:30 PM', 'Sunday: Closed'],
      color: 'green'
    }
  ];

  const getIconColor = (color: string) => {
    const colors = {
      cyan: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20',
      blue: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
      purple: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
      green: 'bg-green-500/10 text-green-400 border border-green-500/20'
    };
    return colors[color as keyof typeof colors] || colors.cyan;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    
    const whatsappMessage = `*New Service Inquiry*\n
*Name:* ${formData.firstName} ${formData.lastName}
*Email:* ${formData.email}
*Mobile:* ${formData.mobile}
*Service:* ${formData.service}
*Message:* ${formData.message}\n
*Sent from:* Unique Photo Copy Center Website`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappNumber = '9045336253';
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    setShowPopup(true);
    
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      service: '',
      message: ''
    });
    
    setTimeout(() => setShowPopup(false), 5000);
  };

  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px),
                linear-gradient(180deg, rgba(0,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }} />
          </div>
        </div>
        
        <div className="relative z-10">
          <Navigation />
      
      {showPopup && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-md w-full mx-4 transform transition-all duration-300 scale-100">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-gray-400 mb-6">
                Your inquiry has been sent via WhatsApp. We'll get back to you shortly!
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="w-full btn-primary"
              >
                Got it!
              </button>
            </div>
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 transition-colors duration-200"
              aria-label="Close popup"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
      
      <div className="container-custom py-6 lg:py-8">
        <div className="text-center mb-8 lg:mb-12 px-4">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-4 rounded-xl shadow-lg shadow-cyan-500/25">
              <Printer className="h-10 w-10 text-black" />
            </div>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
            Have a question or need a quote? Reach out to us. We're here to help with all your printing and copying needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-8">
            <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6 lg:p-8">
              <h2 className="text-xl lg:text-2xl font-bold text-white mb-4 lg:mb-6">Send a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                      placeholder="Enter your first name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-gray-300 mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                    placeholder="Enter your mobile number"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                    Service Needed *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                  >
                    <option value="" className="bg-gray-800">Select a service</option>
                    <option value="photocopying" className="bg-gray-800">Photocopying</option>
                    <option value="color-printing" className="bg-gray-800">Color Printing</option>
                    <option value="document-scanning" className="bg-gray-800">Document Scanning</option>
                    <option value="lamination" className="bg-gray-800">Lamination</option>
                    <option value="binding" className="bg-gray-800">Binding</option>
                    <option value="large-format" className="bg-gray-800">Large Format Printing</option>
                    <option value="other" className="bg-gray-800">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors duration-200 resize-none text-sm sm:text-base"
                    placeholder="Please describe your requirements (e.g., number of copies, paper size, single/double-sided, etc.)"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full btn-primary flex items-center justify-center space-x-2 py-3 sm:py-4 ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-5 w-5" />
                      <span>Send via WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-md border border-cyan-500/20 rounded-2xl shadow-xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Zap className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Quick Inquiry</h3>
                  <p className="text-cyan-400">Get instant quotes for your needs</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm text-gray-300">Fast & Reliable Service</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm text-gray-300">Instant response via WhatsApp</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-sm text-gray-300">Competitive Pricing</span>
                </div>
              </div>

              <a href="tel:9045336253" className="w-full mt-4 btn-neon block text-center">
                Call Now for a Quote
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${getIconColor(info.color)}`}>
                      <info.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, detailIndex) => {
                          if (info.title === 'Call Us' && detail.includes('9')) {
                            return (
                              <a 
                                key={detailIndex} 
                                href={`tel:${detail}`} 
                                className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                              >
                                {detail}
                              </a>
                            );
                          } else if (info.title === 'Email Us' && detail.includes('@')) {
                            return (
                              <a 
                                key={detailIndex} 
                                href={`mailto:${detail}`} 
                                className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                              >
                                {detail}
                              </a>
                            );
                          } else {
                            return (
                              <p key={detailIndex} className="text-gray-400">{detail}</p>
                            );
                          }
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-md border border-cyan-500/20 rounded-2xl shadow-xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                  <FileText className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Business Information</h3>
                  <p className="text-cyan-400">Registration & Tax Details</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                  <div>
                    <span className="text-sm text-gray-400">GST Number:</span>
                    <p className="text-white font-medium">09CMFPK6412H1Z1</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                  <div>
                    <span className="text-sm text-gray-400">Business Name:</span>
                    <p className="text-white font-medium">Unique Photo Copy Center</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Find Us Here</h3>
              <div className="aspect-w-16 aspect-h-9 bg-gray-800/50 rounded-lg overflow-hidden border border-gray-600">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.103333848395!2d77.412613!3d23.239238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c4269f3f5b3df%3A0x43f8692997613ad3!2sUnique%20Photo%20Copy%20Center!5e0!3m2!1sen!2sin!4v1623456789012!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-md border border-purple-500/20 rounded-2xl shadow-xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Our Commitment</h3>
                  <p className="text-purple-400 font-medium">Quality & Precision</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <p className="text-gray-300">We are dedicated to providing the highest quality prints and copies with meticulous attention to detail, ensuring your documents look professional every time.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 px-4">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Quick answers to common questions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">What are your printing and copying rates?</h3>
              <p className="text-gray-400">Our rates are competitive and depend on the volume, paper type, and color options. Contact us with your requirements for a precise quote.</p>
            </div>
            
            <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">What is the turnaround time?</h3>
              <p className="text-gray-400">Most small jobs can be completed while you wait. For larger orders, we provide an estimated completion time when you place your order.</p>
            </div>
            
            <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Can I send my files for printing online?</h3>
              <p className="text-gray-400">Yes, you can email us your documents or send them via WhatsApp. Please specify your printing requirements in the message.</p>
            </div>
            
            <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-2">What types of binding do you offer?</h3>
              <p className="text-gray-400">We offer spiral binding, comb binding, and thermal binding to give your documents a professional finish.</p>
            </div>
          </div>
        </div>
      </div>
        </div>
      </main>

      <Footer />
    </>
  );
}