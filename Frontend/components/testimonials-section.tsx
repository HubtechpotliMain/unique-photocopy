'use client';

import { Star, Quote, FileImage, Zap, Sparkles, User } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      service: 'A0 Blueprint Printing',
      rating: 5,
      feedback: 'Excellent quality printing for my construction project blueprints. The A0 prints were crystal clear and delivered on time. Best service in Aligarh!',
      avatar: '/placeholder-user.jpg'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      service: 'Document Scanning',
      rating: 5,
      feedback: 'Professional document scanning service with high-quality digital copies. They preserved all the details perfectly. Very reliable and affordable!',
      avatar: '/placeholder-user.jpg'
    },
    {
      id: 3,
      name: 'Mohammad Ali',
      service: 'Map Printing',
      rating: 5,
      feedback: 'Needed detailed survey maps for my property work. The quality was outstanding and the pricing was very reasonable. Highly recommend!',
      avatar: '/placeholder-user.jpg'
    },
    {
      id: 4,
      name: 'Dr. Sunita Verma',
      service: 'Photo Lamination',
      rating: 5,
      feedback: 'Perfect lamination service for my certificates and important documents. They look brand new and are well protected now. Great work!',
      avatar: '/placeholder-user.jpg'
    },
    {
      id: 5,
      name: 'Amit Construction',
      service: 'Large Format Printing',
      rating: 5,
      feedback: 'Been using their services for 3+ years for all our architectural drawings. Consistent quality, fair prices, and always on time. Trusted partner!',
      avatar: '/placeholder-user.jpg'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 via-cyan-900/30 to-slate-900 relative overflow-hidden">
      {/* Futuristic Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 cyber-grid"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.1'%3E%3Cpath d='M40 0l40 40-40 40L0 40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      {/* Floating Holographic Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/6 left-1/8 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/6 right-1/8 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-2/3 left-1/2 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Matrix Rain Effect */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent"
            style={{
              left: `${15 + i * 12}%`,
              height: '100vh',
            }}
            animate={{
              opacity: [0, 0.7, 0],
              scaleY: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Futuristic Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center glass text-cyan-300 px-8 py-4 rounded-full text-lg font-bold mb-8 holo-border pulse-glow"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="mr-3"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
            Customer Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight"
          >
            What Our{' '}
            <span 
              className="gradient-text"
              style={{
                background: 'linear-gradient(45deg, #00ffff, #ff00ff, #ffff00, #00ffff)',
                backgroundSize: '400% 400%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'gradient-shift 3s ease infinite'
              }}
            >
              Customers Say
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed glass p-6 rounded-xl border border-cyan-400/20"
          >
            Real experiences from our <span className="text-cyan-400 font-semibold">valued customers</span> who trust us for their 
            <span className="text-sky-400 font-semibold"> cutting-edge printing solutions</span>
          </motion.div>
        </div>

        {/* Futuristic Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <div className="glass p-8 rounded-3xl shadow-2xl border border-cyan-400/20 hover:border-sky-400/50 transition-all duration-500 hologram-effect relative">
                {/* Holographic Quote Icon */}
                <motion.div 
                  className="mb-8"
                  whileHover={{ rotate: 15, scale: 1.1 }}
                >
                  <div className="glass p-4 rounded-2xl w-fit border border-cyan-400/30 group-hover:border-sky-400/50 transition-colors floating">
                    <Quote className="h-10 w-10 text-cyan-400 group-hover:text-sky-400 transition-colors" />
                  </div>
                </motion.div>

                {/* Enhanced Rating */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-1">
                    {renderStars(testimonial.rating)}
                  </div>
                  <motion.div
                    className="glass px-4 py-2 rounded-full border border-cyan-400/20"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <span className="text-cyan-300 font-bold text-lg">{testimonial.rating}.0</span>
                  </motion.div>
                </div>

                {/* Enhanced Feedback */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="mb-8"
                >
                  <p className="text-gray-200 group-hover:text-white leading-relaxed text-lg transition-colors">
                    "{testimonial.feedback}"
                  </p>
                </motion.div>

                {/* Futuristic Customer Info */}
                <div className="flex items-center space-x-5 pt-6 border-t border-cyan-400/20">
                  <motion.div 
                    className="w-16 h-16 glass rounded-full flex items-center justify-center border border-cyan-400/30 group-hover:border-sky-400/50 transition-colors floating"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <User className="h-8 w-8 text-cyan-400 group-hover:text-sky-400 transition-colors" />
                  </motion.div>
                  <div className="flex-1">
                    <motion.h4 
                      className="font-bold text-xl text-white group-hover:text-cyan-300 transition-colors"
                      whileHover={{ scale: 1.05 }}
                    >
                      {testimonial.name}
                    </motion.h4>
                    <p className="text-gray-400 group-hover:text-gray-300 font-medium transition-colors">
                      {testimonial.service}
                    </p>
                  </div>
                </div>

                {/* Holographic Elements */}
                <motion.div 
                  className="absolute top-6 right-6 w-4 h-4 bg-cyan-400/50 rounded-full"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                />
                <motion.div 
                  className="absolute bottom-6 left-6 w-2 h-2 bg-indigo-400/50 rounded-full"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 1, 0.3]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 + index * 0.3 }}
                />

                {/* Hover Scan Line Effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    background: 'linear-gradient(45deg, transparent 30%, rgba(0, 255, 255, 0.1) 50%, transparent 70%)',
                  }}
                  animate={{
                    backgroundPosition: ['-100%', '200%']
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Futuristic Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center glass rounded-3xl p-12 lg:p-16 border border-cyan-400/30 hologram-effect"
        >
          <motion.h3 
            className="text-4xl lg:text-5xl font-black mb-6 gradient-text"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: "spring", bounce: 0.4 }}
          >
            Ready to Experience{' '}
            <span 
              style={{
                background: 'linear-gradient(45deg, #00ffff, #ff00ff, #ffff00, #00ffff)',
                backgroundSize: '400% 400%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'gradient-shift 3s ease infinite'
              }}
            >
              Next-Gen Service
            </span>
            ?
          </motion.h3>
          <motion.p 
            className="text-gray-300 mb-10 max-w-3xl mx-auto text-xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Join hundreds of satisfied customers who trust{' '}
            <span className="text-cyan-400 font-semibold">Unique Photo Copy Center</span> for their 
            <span className="text-sky-400 font-semibold"> advanced printing solutions</span>.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <Link href="/contact"
              className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 text-white px-10 py-5 rounded-2xl font-black text-xl transition-all duration-300 shadow-2xl hover:shadow-cyan-500/50 pulse-glow holo-border"
              style={{
                background: 'linear-gradient(45deg, #00ffff, #0ea5e9, #6366f1)',
                backgroundSize: '200% 200%',
                animation: 'gradient-shift 2s ease infinite',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Your Quote Today
            </Link>
            <Link
              href="/services"
              className="glass border border-cyan-400/50 hover:border-sky-400/70 text-cyan-300 hover:text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Our Services
            </Link>
          </div>

          {/* Background Animation Elements */}
          <motion.div
            className="absolute top-8 right-8 w-6 h-6 bg-cyan-400/30 rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-8 left-8 w-4 h-4 bg-indigo-400/30 rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;