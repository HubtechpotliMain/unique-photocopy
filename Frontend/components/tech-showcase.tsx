'use client';

import { motion } from 'framer-motion';
import { Cpu, Zap, Shield, Eye, Layers, Sparkles } from 'lucide-react';

const TechShowcase = () => {
  const technologies = [
    {
      icon: Cpu,
      title: 'Advanced Processing',
      description: 'State-of-the-art printing technology for precise output',
      features: ['High-Resolution Scanning', 'Color Accuracy', 'Fast Processing']
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Multi-layer quality checks ensure perfect results',
      features: ['Quality Verification', 'Error Detection', 'Performance Monitoring']
    },
    {
      icon: Zap,
      title: 'Lightning Speed',
      description: 'Optimized workflows for rapid turnaround times',
      features: ['Quick Setup', 'Batch Processing', 'Same-day Delivery']
    }
  ];

  const floatingElements = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Dark Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-cyan-900/40 to-slate-900"></div>
      
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 cyber-grid opacity-5"></div>
      
      {/* Floating Holographic Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingElements.map((element) => (
          <motion.div
            key={element.id}
            className="absolute rounded-full"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              width: element.size,
              height: element.size,
              background: `radial-gradient(circle, rgba(0, 255, 255, 0.3), rgba(14, 165, 233, 0.2), transparent)`,
            }}
            animate={{
              y: [-20, -80, -20],
              x: [-10, 10, -10],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              delay: element.delay,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Large Glowing Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center glass text-cyan-300 px-8 py-4 rounded-full text-lg font-bold mb-8 holo-border pulse-glow"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="mr-3"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
            Advanced Technology
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight"
          >
            Powered by{' '}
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
              Innovation
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            Experience the future of printing with our cutting-edge technology and precision-engineered processes
          </motion.p>
        </div>

        {/* Technology Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ 
                  y: -20, 
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <div className="glass p-10 rounded-3xl shadow-2xl border border-cyan-400/20 hover:border-sky-400/50 transition-all duration-500 hologram-effect">
                  {/* Icon Container */}
                  <motion.div 
                    className="relative mb-8"
                    whileHover={{ rotate: 10 }}
                  >
                    <div className="glass p-6 rounded-2xl w-fit mx-auto border border-cyan-400/30 group-hover:border-sky-400/50 transition-colors floating">
                      <Icon className="w-16 h-16 text-cyan-400 group-hover:text-sky-400 transition-colors" />
                    </div>
                    {/* Rotating Ring */}
                    <motion.div
                      className="absolute inset-0 border-2 border-cyan-400/20 rounded-2xl"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-3xl font-bold text-white group-hover:text-cyan-300 mb-4 transition-colors">
                      {tech.title}
                    </h3>
                    <p className="text-gray-300 group-hover:text-gray-200 mb-8 text-lg leading-relaxed transition-colors">
                      {tech.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-3">
                      {tech.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          className="flex items-center gap-3 glass p-3 rounded-xl border border-cyan-400/10 group-hover:border-sky-400/20 transition-colors"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.2 + featureIndex * 0.1 }}
                        >
                          <motion.div
                            className="w-2 h-2 bg-cyan-400 rounded-full"
                            animate={{ 
                              scale: [1, 1.3, 1],
                              opacity: [0.7, 1, 0.7]
                            }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity, 
                              delay: featureIndex * 0.3 
                            }}
                          />
                          <span className="text-gray-300 group-hover:text-white font-medium transition-colors">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Hover Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      style={{
                        background: 'linear-gradient(45deg, transparent 30%, rgba(0, 255, 255, 0.05) 50%, transparent 70%)',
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
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Central Processing Unit Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center"
        >
          <div className="glass p-16 rounded-3xl border border-cyan-400/30 hologram-effect relative">
            <motion.div
              className="relative mx-auto w-32 h-32 mb-8"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute inset-0 glass rounded-full border-2 border-cyan-400/50"></div>
              <motion.div
                className="absolute inset-4 glass rounded-full border border-sky-400/50"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <Eye className="w-12 h-12 text-cyan-400" />
                </div>
              </motion.div>
              <motion.div
                className="absolute -inset-2 border border-cyan-400/20 rounded-full"
                animate={{ rotate: 180 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            
            <h3 className="text-4xl font-black gradient-text mb-4">
              Precision Processing Core
            </h3>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Our advanced processing system ensures every print meets the highest standards of quality and accuracy
            </p>

            {/* Data Flow Lines */}
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px h-20 bg-gradient-to-t from-transparent via-cyan-400/50 to-transparent"
                style={{
                  left: `${20 + i * 12}%`,
                  top: '20%',
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scaleY: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechShowcase;