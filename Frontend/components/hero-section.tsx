'use client';

import { motion } from 'framer-motion';
import { Copy, FileImage, Printer, Phone, MapPin, Star, Clock, Shield, Zap, Eye, Cpu, Hexagon } from 'lucide-react';
import Link from 'next/link';

const services = [
  { icon: Copy, title: 'Large Format Copy', price: '₹80', size: 'A0 Size', color: 'from-blue-500 to-blue-600' },
  { icon: FileImage, title: 'Blueprint Printing', price: '₹60', size: 'A1 Size', color: 'from-green-500 to-green-600' },
  { icon: Printer, title: 'Document Copy', price: '₹35', size: 'A2 Size', color: 'from-indigo-500 to-indigo-600' },
];

const features = [
  { icon: Clock, text: 'Same Day Service' },
  { icon: Shield, text: 'Quality Guaranteed' },
  { icon: Star, text: '15+ Years Experience' },
];

export default function UniquePhotoCopyHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-800 to-slate-900">
      {/* Futuristic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-cyan-900/20"></div>
      {/* Holographic Overlay */}
      <div className="absolute inset-0 glass-dark"></div>
      
      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      {/* Futuristic Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Holographic Hexagons */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-20 right-20 w-40 h-40"
        >
          <Hexagon className="w-full h-full text-cyan-400/30 pulse-glow" />
        </motion.div>
        
        {/* Floating Tech Elements */}
        <motion.div
          animate={{ 
            rotate: -360,
            y: [-15, 15, -15],
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-32 left-16 w-32 h-32 glass rounded-xl floating"
        >
          <div className="w-full h-full flex items-center justify-center">
            <Cpu className="w-16 h-16 text-indigo-400/50" />
          </div>
        </motion.div>
        
        {/* Neon Circuit */}
        <motion.div
          animate={{ 
            rotate: 180,
            x: [-8, 8, -8],
          }}
          transition={{ 
            rotate: { duration: 15, repeat: Infinity, ease: "linear" },
            x: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-1/2 right-1/4 w-24 h-24 holo-border rounded-lg flex items-center justify-center"
        >
          <Eye className="w-12 h-12 text-cyan-300/60 neon-text" />
        </motion.div>

        {/* Matrix Rain Effect */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-green-400/50 to-transparent"
            style={{
              left: `${10 + i * 12}%`,
              height: '100vh',
            }}
            animate={{
              opacity: [0, 1, 0],
              scaleY: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* Enhanced Holographic Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => {
          const size = Math.random() * 6 + 3;
          const delay = Math.random() * 8;
          const duration = 4 + Math.random() * 6;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: size,
                height: size,
                background: `radial-gradient(circle, 
                  rgba(0, 255, 255, ${0.2 + Math.random() * 0.4}), 
                  rgba(255, 0, 255, ${0.1 + Math.random() * 0.3}),
                  transparent)`
              }}
              animate={{
                y: [-30, -120, -30],
                x: [-15, 15, -15],
                opacity: [0.1, 0.8, 0.1],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
              }}
            />
          );
        })}
        
        {/* Holographic Document Elements */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`holo-doc-${i}`}
            className="absolute glass rounded-lg border border-cyan-400/20"
            style={{
              width: 40 + Math.random() * 20,
              height: 50 + Math.random() * 20,
              left: `${15 + i * 15}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              y: [-20, -60, -20],
              rotate: [-10, 10, -10],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 8 + i * 0.5,
              repeat: Infinity,
              delay: i * 2,
              ease: "easeInOut"
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <FileImage className="w-4 h-4 text-cyan-400/60" />
            </div>
          </motion.div>
        ))}

        {/* Floating Data Streams */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`stream-${i}`}
            className="absolute w-px h-20 bg-gradient-to-t from-transparent via-blue-400/50 to-transparent"
            style={{
              left: `${20 + i * 15}%`,
              top: `${Math.random() * 80}%`,
            }}
            animate={{
              scaleY: [0, 1, 0],
              opacity: [0, 1, 0],
              y: [-40, 0, 40],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Column */}
            <div className="space-y-8 relative">
              {/* Futuristic Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="inline-flex items-center gap-3 glass text-cyan-300 px-6 py-3 rounded-full text-sm font-medium holo-border shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 group pulse-glow"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center"
                >
                  <Zap className="w-4 h-4 text-white" />
                </motion.div>
                <span className="gradient-text font-bold text-lg">
                  15+ Years of Excellence
                </span>
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-green-400 rounded-full shadow-lg shadow-green-400/50"
                />
              </motion.div>

              {/* Enhanced Main Heading */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.3 }}
                className="space-y-6 relative"
              >
                <div className="relative">
                  {/* Animated Background Text */}
                  <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 0.03, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="absolute -top-4 -left-4 text-8xl lg:text-9xl font-black text-blue-600 select-none"
                    style={{ zIndex: -1 }}
                  >
                    UNIQUE
                  </motion.div>
                  
                  <h1 className="relative z-10">
                    <motion.span 
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="block text-6xl lg:text-8xl font-black neon-text leading-tight"
                      style={{
                        background: 'linear-gradient(45deg, #00ffff, #ff00ff, #ffff00, #00ffff)',
                        backgroundSize: '400% 400%',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        animation: 'gradient-shift 3s ease infinite'
                      }}
                    >
                      UNIQUE
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className="block text-5xl lg:text-7xl font-bold gradient-text leading-tight mt-4"
                    >
                      PHOTO COPY
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.7 }}
                      className="block text-5xl lg:text-7xl font-bold text-white leading-tight mt-4 relative hologram-effect"
                    >
                      CENTER
                      {/* Holographic underline */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: 1.2 }}
                        className="absolute bottom-0 left-0 h-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 rounded-full pulse-glow"
                        style={{
                          boxShadow: '0 0 20px rgba(0, 255, 255, 0.8), 0 0 40px rgba(255, 0, 255, 0.6)'
                        }}
                      />
                    </motion.span>
                  </h1>
                </div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-xl lg:text-2xl text-cyan-300 font-medium glass p-4 rounded-lg border border-cyan-400/30" 
                  style={{ 
                    fontFamily: 'Noto Sans Devanagari, sans-serif',
                    textShadow: '0 0 10px rgba(0, 255, 255, 0.5)'
                  }}
                >
                  बड़े नक्शे की कॉपी • सबसे सस्ता सबसे अच्छा
                </motion.div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="text-lg text-gray-300 max-w-lg leading-relaxed"
                >
                  <span className="text-cyan-400 font-semibold">Next-Generation</span> printing solutions for all your document, blueprint, and large format needs. 
                  <span className="text-indigo-400"> Quality guaranteed</span> with same-day service.
                </motion.p>
              </motion.div>

              {/* Futuristic Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div 
                      key={index} 
                      className="flex items-center gap-3 glass px-6 py-3 rounded-full shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 holo-border group"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      >
                        <Icon className="w-5 h-5 text-cyan-400 group-hover:text-indigo-400 transition-colors" />
                      </motion.div>
                      <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                        {feature.text}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Futuristic CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-6"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/contact"
                    className="inline-block bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-500 text-black px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-cyan-500/50 pulse-glow holo-border"
                    style={{
                      background: 'linear-gradient(45deg, #00ffff, #ff00ff, #ffff00)',
                      backgroundSize: '200% 200%',
                      animation: 'gradient-shift 2s ease infinite',
                      textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                    }}
                  >
                    Get Free Quote
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="tel:9045336253"
                    className="inline-flex items-center gap-3 glass border border-cyan-400/50 text-cyan-300 hover:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/30 group"
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Phone className="w-6 h-6 group-hover:text-cyan-400 transition-colors" />
                    </motion.div>
                    Call Now: 9045336253
                  </Link>
                </motion.div>
              </motion.div>

              {/* Futuristic Address */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="glass p-6 rounded-xl border border-cyan-400/30"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="mt-1"
                  >
                    <MapPin className="w-6 h-6 text-cyan-400" />
                  </motion.div>
                  <div>
                    <p className="font-bold text-white text-lg mb-2">Visit Our Store</p>
                    <p className="text-gray-300 leading-relaxed">
                      52, Avas Vikas Colony, Jail Road, Near Bijali Ghar, Aligarh-202001
                    </p>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, delay: 2 }}
                      className="h-px bg-gradient-to-r from-cyan-400 to-indigo-500 mt-3"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Futuristic Services */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-center lg:text-left glass p-6 rounded-2xl border border-indigo-400/30"
              >
                <motion.h3 
                  className="text-3xl font-bold mb-4 gradient-text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Our Services
                </motion.h3>
                <p className="text-gray-300 text-lg">
                  <span className="text-cyan-400">Advanced</span> printing solutions at 
                  <span className="text-indigo-400"> competitive prices</span>
                </p>
              </motion.div>

              <div className="space-y-6">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, x: 50, rotateY: -15 }}
                      animate={{ opacity: 1, x: 0, rotateY: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
                      whileHover={{ 
                        scale: 1.05, 
                        y: -5,
                        rotateY: 5,
                        transition: { duration: 0.3 }
                      }}
                      className="glass p-6 rounded-2xl shadow-2xl cursor-pointer group border border-cyan-400/20 hover:border-indigo-400/50 transition-all duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${service.color.includes('blue') ? 'rgba(59, 130, 246, 0.1)' :
                          service.color.includes('green') ? 'rgba(34, 197, 94, 0.1)' :
                          service.color.includes('indigo') ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'}, rgba(0, 0, 0, 0.3))`
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-5">
                          <motion.div 
                            className="glass p-4 rounded-xl border border-cyan-400/30 group-hover:border-indigo-400/50 transition-colors"
                            whileHover={{ rotate: 15 }}
                          >
                            <Icon className="w-8 h-8 text-cyan-400 group-hover:text-indigo-400 transition-colors" />
                          </motion.div>
                          <div>
                            <h4 className="text-xl font-bold text-white">{service.title}</h4>
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                              {service.size}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <motion.div 
                            className="text-3xl font-black gradient-text group-hover:scale-110 transition-transform"
                            whileHover={{ scale: 1.1 }}
                          >
                            {service.price}
                          </motion.div>
                          <div className="text-gray-400 text-sm">Starting from</div>
                        </div>
                      </div>
                      
                      {/* Hover effect line */}
                      <motion.div
                        className="h-px bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  );
                })}
              </div>

              {/* Futuristic Status Panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="glass p-8 rounded-2xl shadow-2xl border border-green-400/30 pulse-glow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-green-400" />
                    <div className="text-3xl font-black gradient-text mb-1">OPEN</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-white">Mon - Sat: 9am - 8pm</div>
                    <div className="text-sm text-gray-300">Sunday Closed</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}