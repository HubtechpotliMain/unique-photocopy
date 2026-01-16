'use client';

import Footer from '@/components/footer';
import Navigation from '@/components/navigation';
import { motion } from 'framer-motion';
import { Award, Users, Building, History, Target, Lightbulb, Shield, Zap, Heart, Star } from 'lucide-react';
import Link from 'next/link';

const AboutPage = () => {

  const milestones = [
    { icon: History, year: '2005', title: 'Founded in Aligarh', description: 'Established with a mission to provide quality printing services.' },
    { icon: Users, year: '2010', title: '1,000+ Happy Clients', description: 'Reached a major milestone serving over a thousand clients.' },
    { icon: Building, year: '2018', title: 'Expanded Services', description: 'Introduced large format and blueprint printing.' },
    { icon: Award, year: '2023', title: 'Top Rated in Aligarh', description: 'Recognized for outstanding customer service and quality.' }
  ];

  return (
    <div className="bg-slate-900 text-white">
      <>
        <Navigation />
        <main className="relative overflow-hidden">
          {/* Hero Section */}
          <section className="py-24 sm:py-32 bg-gradient-to-b from-slate-900 via-cyan-900/20 to-slate-900">
            <div className="absolute inset-0 opacity-10 cyber-grid"></div>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/6 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/6 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>
            <div className="container mx-auto px-6 lg:px-8 relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center justify-center glass text-cyan-300 px-8 py-4 rounded-full text-lg font-bold mb-8 holo-border pulse-glow"
              >
                <Award className="w-5 h-5 mr-3" />
                About Our Legacy
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight"
              >
                Pioneering Printing Excellence in{' '}
                <span className="gradient-text" style={{ background: 'linear-gradient(45deg, #00ffff, #0ea5e9, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Aligarh
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed glass p-6 rounded-xl border border-cyan-400/20"
              >
                For over 15 years, Unique Photo Copy Center has been the trusted partner for students, professionals, and businesses, delivering unparalleled quality and service in documentation and printing.
              </motion.p>
            </div>
          </section>

          {/* Mission and Vision Section */}
          <section className="py-20 relative">
            <div className="container mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <div className="glass p-8 rounded-3xl border border-cyan-400/20 hologram-effect">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="glass p-4 rounded-xl border border-cyan-400/30">
                      <Target className="w-10 h-10 text-cyan-400" />
                    </div>
                    <h2 className="text-4xl font-bold">Our Mission</h2>
                  </div>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    To provide the highest quality printing and documentation services with speed and precision, ensuring our customers achieve their academic and professional goals with perfectly presented materials every time.
                  </p>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
                <div className="glass p-8 rounded-3xl border border-indigo-400/20 hologram-effect">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="glass p-4 rounded-xl border border-indigo-400/30">
                      <Lightbulb className="w-10 h-10 text-indigo-400" />
                    </div>
                    <h2 className="text-4xl font-bold">Our Vision</h2>
                  </div>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    To be Aligarh's most innovative and reliable one-stop printing solution, continuously adopting new technologies to meet the evolving needs of our community and setting the standard for service excellence.
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Our Journey Section */}
          <section className="py-20 bg-slate-900/50">
            <div className="container mx-auto px-6 lg:px-8">
              <div className="text-center mb-20">
                <h2 className="text-5xl font-black text-white">Our Journey Through Time</h2>
                <p className="text-xl text-gray-400 mt-4 max-w-2xl mx-auto">Key milestones that have shaped our story.</p>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 h-full w-1 bg-cyan-400/20 transform -translate-x-1/2"></div>
                {milestones.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center w-full mb-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                  >
                    <div className={`w-1/2 flex ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                      {index % 2 === 0 && (
                        <div className="w-full md:w-2/3 glass p-6 rounded-2xl border border-cyan-400/30 text-right">
                          <h3 className="text-2xl font-bold text-cyan-300">{item.title}</h3>
                          <p className="text-gray-300">{item.description}</p>
                        </div>
                      )}
                    </div>
                    <div className="w-12 h-12 bg-slate-800 border-2 border-cyan-400 rounded-full flex-shrink-0 z-10 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className={`w-1/2 flex ${index % 2 !== 0 ? 'justify-start' : 'justify-end'}`}>
                      {index % 2 !== 0 && (
                        <div className="w-full md:w-2/3 glass p-6 rounded-2xl border border-cyan-400/30 text-left">
                          <h3 className="text-2xl font-bold text-cyan-300">{item.title}</h3>
                          <p className="text-gray-300">{item.description}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Core Values Section */}
          <section className="py-20">
            <div className="container mx-auto px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-5xl font-black text-white">Our Core Values</h2>
                <p className="text-xl text-gray-400 mt-4">The principles that drive our commitment to you.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {[
                  { icon: Award, title: 'Unmatched Quality', desc: 'Using premium materials for crisp, professional results.' },
                  { icon: Zap, title: 'Speed & Efficiency', desc: 'Fast turnaround times to meet your urgent deadlines.' },
                  { icon: Heart, title: 'Customer Focus', desc: 'Friendly, helpful service tailored to your specific needs.' },
                  { icon: Shield, title: 'Reliability', desc: 'Consistent, dependable results you can count on every time.' }
                ].map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.15 }}
                    className="text-center group"
                  >
                    <motion.div
                      className="glass p-6 rounded-3xl mb-6 inline-block border border-cyan-400/30 group-hover:border-sky-400/50 transition-all duration-300 floating"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                    >
                      <value.icon className="w-12 h-12 text-cyan-400 group-hover:text-sky-400 transition-colors" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 mb-2">{value.title}</h3>
                    <p className="text-gray-300 group-hover:text-gray-200">{value.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20">
            <div className="container mx-auto px-6 lg:px-8">
              <div className="relative glass rounded-3xl p-12 lg:p-16 shadow-2xl border border-cyan-400/30 hologram-effect text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl lg:text-5xl font-black text-white mb-6"
                >
                  Have a Project in Mind?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
                >
                  Let's bring your ideas to life. Contact us today for a free consultation and quote.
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
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    </div>
  );
};

export default AboutPage;