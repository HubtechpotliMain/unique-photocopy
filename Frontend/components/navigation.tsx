'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Printer, LogIn } from 'lucide-react';
import Image from 'next/image';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'Contact', href: '/contact' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-50 backdrop-blur-lg border-b border-cyan-400/20">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg shadow-lg overflow-hidden">
              <Image 
                src="/logo.jpg" 
                alt="Unique Photo Copy Center Logo" 
                width={48} 
                height={48} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl lg:text-2xl font-bold text-white">UNIQUE</span>
              <span className="text-xs sm:text-sm text-cyan-400">Photo Copy Center</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-xl">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-semibold text-gray-300 hover:text-cyan-400 transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/login" 
              className="px-4 py-2 font-semibold text-cyan-400 rounded-lg border-2 border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white transition-all duration-200"
            >
              Login
            </Link>
            <Link 
              href="/register" 
              className="px-4 py-2 font-semibold text-white rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 transition-all duration-200 hover:scale-105"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-cyan-400 transition-colors duration-200"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black bg-opacity-80 backdrop-blur-lg border-t border-cyan-400/20 py-4 px-4">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="font-semibold text-gray-300 hover:text-cyan-400 py-3 px-3 rounded-lg transition-colors duration-200 text-base"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-cyan-400/20 space-y-3">
                <Link
                  href="/login"
                  className="block w-full text-center py-3 text-sm font-semibold text-cyan-400 rounded-lg border-2 border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <LogIn className="h-4 w-4 mr-2 inline" />
                  Login
                </Link>
                <Link
                  href="/register"
                  className="block w-full text-center py-3 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;