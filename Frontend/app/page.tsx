"use client"

import Navigation from '../components/navigation';
import HeroSection from '../components/hero-section';
import FeaturesSection from '../components/features-section';
import TechShowcase from '../components/tech-showcase';
import TestimonialsSection from '../components/testimonials-section';
import Footer from '../components/footer';
import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Futuristic Background Grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-purple-900/20"></div>
      
      {/* Animated Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }}
      ></div>
      
      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <Navigation />
      <HeroSection />
      
      {/* Workplace Gallery Section */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-slate-900/50 to-slate-900/80">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Workplace</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Take a look inside our modern printing facility equipped with state-of-the-art technology
            </p>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-cyan-400/20">
            {/* Desktop Image */}
            <div className="hidden md:block">
              <Image
                src="/service1.jpg"
                alt="Unique Photo Copy Center - Desktop Workspace View"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
            
            {/* Mobile Image */}
            <div className="block md:hidden">
              <Image
                src="/service2.jpg"
                alt="Unique Photo Copy Center - Mobile Workspace View"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
            
            {/* Overlay with glassmorphism effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/30 pointer-events-none">
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass p-6 rounded-xl border border-cyan-400/30">
                  <h3 className="text-xl font-bold text-white mb-2">Professional Equipment</h3>
                  <p className="text-gray-300 text-sm">
                    Our facility features advanced printing technology and a clean, organized workspace 
                    to ensure the highest quality output for all your printing needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <FeaturesSection />
      <TechShowcase />
      <TestimonialsSection />
      <Footer />
      
      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </main>
  );
}