import Link from 'next/link';
import { Phone, Mail, MapPin, Printer, Scan, FileText, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 py-8 lg:py-12 px-4 lg:px-0">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <Image 
                  src="/logo.jpg" 
                  alt="Unique Photo Copy Center Logo" 
                  width={48} 
                  height={48} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">Unique Photo Copy</span>
                <span className="text-sm text-cyan-400">Center</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional printing and copying services specializing in large format prints, blueprints, 
              and document scanning. Serving Aligarh with quality excellence.
            </p>
            <div className="mt-3">
              <p className="text-gray-500 text-xs">GST NO: 09CMFPK6412H1Z1</p>
            </div>
            <div className="flex space-x-4">
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200 hover:scale-110 transform">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform inline-block">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform inline-block">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform inline-block">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform inline-block">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="/services" className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform">
                  <Printer className="h-4 w-4 mr-2" />
                  Large Format Printing
                </a>
              </li>
              <li>
                <a href="/services" className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform">
                  <FileText className="h-4 w-4 mr-2" />
                  Blueprints & Drawings
                </a>
              </li>
              <li>
                <a href="/services" className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform">
                  <Scan className="h-4 w-4 mr-2" />
                  Document Scanning
                </a>
              </li>
              <li>
                <a href="/services" className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform">
                  <Mail className="h-4 w-4 mr-2" />
                  Binding & Finishing
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-cyan-400 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">24/7 Support</p>
                  <a href="tel:+919045336253" className="text-white font-medium hover:text-cyan-300 transition-colors duration-200">+91 90453 36253</a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-cyan-400 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">Email Us</p>
                  <a href="mailto:uniquenet77@gmail.com" className="text-white font-medium hover:text-cyan-300 transition-colors duration-200">uniquenet77@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-cyan-400 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">Our Location</p>
                  <p className="text-white font-medium text-sm leading-relaxed">52, Avas Vikas Colony, Jail Road, Near Bijali Ghar, Aligarh-202001</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6 px-4 lg:px-0">
          <div className="flex flex-col items-center space-y-6">
            {/* Copyright and Policy Links */}
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 w-full">
              <p className="text-gray-500 text-sm text-center md:text-left">
                © {currentYear} Unique Photo Copy Center. All Rights Reserved.
              </p>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200 text-center">
                  Privacy Policy
                </Link>
                <Link href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200 text-center">
                  Terms of Service
                </Link>
              </div>
            </div>
            
            {/* Powered by TechPotli */}
            <div className="flex flex-col items-center space-y-3">
              <p className="text-gray-500 text-sm">Designed by</p>
              <a 
                href="https://techpotli.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200 group"
              >
                <img 
                  src="/New_Techpotli_Logo.png" 
                  alt="TechPotli" 
                  className="h-8 lg:h-10 w-auto filter brightness-0 invert opacity-70 group-hover:opacity-90 transition-all duration-200"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;