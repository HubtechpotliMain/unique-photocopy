'use client';

import Link from 'next/link';
import { MapPin, Phone, Clock, Mail, Navigation, Award, Zap, Sparkles, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const QuickPaySection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900/40 to-slate-900 text-white relative overflow-hidden">
      {/* Futuristic Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 cyber-grid"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.1'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Floating Holographic Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/6 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-3/4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Data Stream Lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent"
            style={{
              left: `${20 + i * 15}%`,
              height: '100%',
            }}
            animate={{
              opacity: [0, 0.8, 0],
              scaleY: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Futuristic Main CTA Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-flex items-center justify-center glass text-cyan-300 px-8 py-4 rounded-full text-lg font-bold mb-8 holo-border pulse-glow"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="mr-3"
              >
                <Sparkles className="w-6 h-6" />
              </motion.div>
              Visit Our Digital Hub
            </motion.div>

            <motion.h2 
              className="text-5xl lg:text-7xl font-black mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Visit Our{' '}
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
                Tech Center
              </span>{' '}
              Today
            </motion.h2>
            <motion.div 
              className="text-xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed glass p-6 rounded-xl border border-cyan-400/20"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Experience <span className="text-cyan-400 font-semibold">next-generation printing services</span> at your fingertips. 
              We're located in the heart of Aligarh, ready to serve all your 
              <span className="text-purple-400 font-semibold"> advanced printing and digital solutions</span>.
            </motion.div>
            
            {/* Futuristic CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-16">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="tel:9045336253" 
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 text-black px-10 py-5 rounded-2xl font-black text-xl transition-all duration-300 shadow-2xl hover:shadow-cyan-500/50 pulse-glow holo-border"
                  style={{
                    background: 'linear-gradient(45deg, #00ffff, #ff00ff, #ffff00)',
                    backgroundSize: '200% 200%',
                    animation: 'gradient-shift 2s ease infinite',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Phone className="w-7 h-7" />
                  </motion.div>
                  Call Now: 9045336253
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-3 glass border border-cyan-400/50 hover:border-purple-400/70 text-cyan-300 hover:text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/30"
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity }
                    }}
                  >
                    <Navigation className="w-7 h-7" />
                  </motion.div>
                  Get Directions
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Futuristic Contact Information Grid */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
          >
            {[
              {
                icon: MapPin,
                title: 'Digital Location Hub',
                description: '52, Avas Vikas Colony, Near Bijli Ghar Lal Taal, Jail Road, Aligarh',
                color: 'cyan'
              },
              {
                icon: Phone,
                title: 'Direct Connect',
                description: '9045336253',
                color: 'purple'
              },
              {
                icon: Clock,
                title: 'Operation Hours',
                description: 'Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 6:00 PM',
                color: 'blue'
              },
              {
                icon: Award,
                title: 'Tech Excellence',
                description: '15+ Years of Professional Printing Services in Aligarh',
                color: 'green'
              }
            ].map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="text-center group"
              >
                <div className="glass p-8 rounded-3xl shadow-2xl border border-cyan-400/20 hover:border-purple-400/50 transition-all duration-500 hologram-effect">
                  <motion.div 
                    className="glass w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-cyan-400/30 group-hover:border-purple-400/50 transition-colors floating"
                    whileHover={{ rotate: 15, scale: 1.1 }}
                  >
                    <info.icon className="h-10 w-10 text-cyan-400 group-hover:text-purple-400 transition-colors" />
                  </motion.div>
                  
                  <motion.h3 
                    className="text-2xl font-bold text-white group-hover:text-cyan-300 mb-4 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {info.title}
                  </motion.h3>
                  
                  <p className="text-gray-300 group-hover:text-gray-200 text-lg leading-relaxed whitespace-pre-line transition-colors">
                    {info.description}
                  </p>

                  {/* Holographic Accent Line */}
                  <motion.div
                    className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Floating Indicators */}
                  <motion.div 
                    className="absolute top-4 right-4 w-3 h-3 bg-cyan-400/50 rounded-full"
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default QuickPaySection;
