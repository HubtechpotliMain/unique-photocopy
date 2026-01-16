'use client';

import { FileImage, Copy, Printer, Scan, MapPin, Clock, Shield, Award, Zap, Phone } from "lucide-react";
import { motion } from "framer-motion";
import Link from 'next/link';
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

const ServicesPage = () => {
    const services = [
        {
            icon: Copy,
            title: 'Large Format Printing',
            description: 'Professional A0, A1, A2 size printing for blueprints, maps, and technical drawings. High-quality output guaranteed.'
        },
        {
            icon: FileImage,
            title: 'Document Scanning',
            description: 'High-resolution scanning services for archival and digital backup. Multiple format support including PDF, JPEG.'
        },
        {
            icon: Printer,
            title: 'Blueprint Printing',
            description: 'Specialized printing for engineering drawings, architectural plans, and technical documentation.'
        },
        {
            icon: Scan,
            title: 'Photo Lamination',
            description: 'Professional lamination services to protect your important documents and photos from damage.'
        },
        {
            icon: MapPin,
            title: 'Map Printing',
            description: 'Detailed map printing for survey work, real estate, and navigation purposes. Various scales available.'
        },
        {
            icon: FileImage,
            title: 'Photo Printing',
            description: 'High-quality photo printing in various sizes. Perfect for personal and professional use.'
        }
    ];

    const whyChooseUs = [
        { icon: Clock, title: 'Same Day Service', desc: 'Quick turnaround for urgent projects' },
        { icon: Shield, title: 'Quality Guaranteed', desc: 'printing excellence' },
        { icon: Award, title: 'Professional Grade', desc: 'Latest printing technology and equipment' },
        { icon: Zap, title: 'Affordable Rates', desc: 'Best prices in Aligarh without compromising quality' },
    ];

    const handleWhatsAppContact = (serviceName: string) => {
        const whatsappNumber = '+919045336253';
        const whatsappMessage =
            `*Service Inquiry* 

Hello Unique Photo Copy Center,
I am interested in: ${serviceName}

Please share more details about pricing and availability.

Thank you!`;

        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber.replace('+', '')}&text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <>
            <Navigation />
            <section className="py-20 bg-gradient-to-b from-slate-900 via-cyan-900/50 to-slate-900 relative overflow-hidden">
                {/* Futuristic Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 cyber-grid"></div>
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.1'%3E%3Cpath d='M40 0l40 40-40 40L0 40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>

                {/* Floating Orbs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/6 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/6 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-3/4 left-1/2 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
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
                                <Zap className="w-5 h-5" />
                            </motion.div>
                            Our Professional Services
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight"
                        >
                            Complete{' '}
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
                                Printing Solutions
                            </span>
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed glass p-6 rounded-xl border border-cyan-400/20"
                        >
                            From <span className="text-cyan-400 font-semibold">large format blueprints</span> to document scanning, we provide
                            <span className="text-sky-400 font-semibold"> next-generation printing services</span> with guaranteed quality.
                        </motion.div>
                    </div>

                    {/* Futuristic Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 60, rotateX: -15 }}
                                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                    transition={{ duration: 0.8, delay: index * 0.15 }}
                                    whileHover={{
                                        y: -15,
                                        scale: 1.05,
                                        rotateY: 5,
                                        transition: { duration: 0.3 }
                                    }}
                                    className="group perspective-1000"
                                >
                                    <div className="relative h-full glass p-8 rounded-3xl shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 cursor-pointer border border-cyan-400/20 hover:border-sky-400/40 hologram-effect">
                                        {/* Floating Icon */}
                                        <motion.div
                                            className="glass p-5 rounded-2xl mb-8 inline-block border border-cyan-400/30 group-hover:border-sky-400/50 floating"
                                            whileHover={{ rotate: 15, scale: 1.1 }}
                                        >
                                            <Icon className="w-10 h-10 text-cyan-400 group-hover:text-sky-400 transition-colors" />
                                        </motion.div>

                                        {/* Content */}
                                        <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-300 transition-colors">
                                            {service.title}
                                        </h3>
                                        <p className="text-gray-300 group-hover:text-gray-200 mb-8 leading-relaxed">
                                            {service.description}
                                        </p>

                                        {/* Futuristic Button */}
                                        <motion.button
                                            onClick={() => handleWhatsAppContact(service.title)}
                                            className="w-full glass border border-cyan-400/50 hover:border-sky-400/70 text-cyan-300 hover:text-white py-4 px-8 rounded-2xl font-bold transition-all duration-300 holo-border group-hover:pulse-glow"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <span className="flex items-center justify-center gap-2">
                                                <Zap className="w-5 h-5" />
                                                Get Instant Quote
                                            </span>
                                        </motion.button>

                                        {/* Holographic Elements */}
                                        <motion.div
                                            className="absolute top-6 right-6 w-4 h-4 bg-cyan-400/50 rounded-full"
                                            animate={{
                                                scale: [1, 1.2, 1],
                                                opacity: [0.5, 1, 0.5]
                                            }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                        <motion.div
                                            className="absolute bottom-6 left-6 w-2 h-2 bg-indigo-400/50 rounded-full"
                                            animate={{
                                                scale: [1, 1.5, 1],
                                                opacity: [0.3, 1, 0.3]
                                            }}
                                            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                                        />

                                        {/* Hover Effect Lines */}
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
                            );
                        })}
                    </div>

                    {/* Futuristic Why Choose Us Section */}
                    <div className="relative glass rounded-3xl p-12 lg:p-16 shadow-2xl border border-cyan-400/30 hologram-effect">
                        <div className="text-center mb-16">
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="text-4xl lg:text-5xl font-black text-white mb-6"
                            >
                                Why Choose{' '}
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
                                    Unique Photo Copy Center
                                </span>
                                ?
                            </motion.h3>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-xl text-gray-300 max-w-3xl mx-auto glass p-6 rounded-xl border border-cyan-400/20"
                            >
                                serving Aligarh with the
                                <span className="text-sky-400 font-semibold"> best printing solutions</span> at competitive prices.
                            </motion.div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                            {whyChooseUs.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 40, scale: 0.8 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ duration: 0.8, delay: index * 0.15 }}
                                        whileHover={{
                                            y: -10,
                                            scale: 1.05,
                                            transition: { duration: 0.3 }
                                        }}
                                        className="text-center group"
                                    >
                                        <motion.div
                                            className="glass p-6 rounded-3xl mb-6 inline-block border border-cyan-400/30 group-hover:border-sky-400/50 transition-all duration-300 floating"
                                            whileHover={{ rotate: 10 }}
                                        >
                                            <Icon className="w-12 h-12 text-cyan-400 group-hover:text-sky-400 transition-colors" />
                                        </motion.div>
                                        <motion.h4
                                            className="text-2xl font-bold text-white group-hover:text-cyan-300 mb-4 transition-colors"
                                            whileHover={{ scale: 1.05 }}
                                        >
                                            {item.title}
                                        </motion.h4>
                                        <p className="text-gray-300 group-hover:text-gray-200 text-lg leading-relaxed transition-colors">
                                            {item.desc}
                                        </p>

                                        {/* Holographic Accent */}
                                        <motion.div
                                            className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                            initial={{ scaleX: 0 }}
                                            whileHover={{ scaleX: 1 }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Futuristic Call to Action */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="text-center mt-16 pt-12 border-t border-cyan-400/30"
                        >
                            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link
                                        href="/contact"
                                        className="inline-block bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 text-white px-10 py-5 rounded-2xl font-black text-xl transition-all duration-300 shadow-2xl hover:shadow-cyan-500/50 pulse-glow holo-border"
                                        style={{
                                            background: 'linear-gradient(45deg, #00ffff, #0ea5e9, #6366f1)',
                                            backgroundSize: '200% 200%',
                                            animation: 'gradient-shift 2s ease infinite',
                                            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                                        }}
                                    >
                                        Get Free Consultation
                                    </Link>
                                </motion.div>

                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link
                                        href="tel:9045336253"
                                        className="flex items-center gap-3 glass border border-cyan-400/50 text-cyan-300 hover:text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/30 group"
                                    >
                                        <motion.div
                                            animate={{ rotate: [0, 15, -15, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        >
                                            <Phone className="w-7 h-7 group-hover:text-cyan-400 transition-colors" />
                                        </motion.div>
                                        Call: 9045336253
                                    </Link>
                                </motion.div>
                            </div>
                            <motion.div
                                className="text-gray-400 text-lg mt-6 glass p-4 rounded-xl border border-cyan-400/20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                            >
                                Visit us at: <span className="text-cyan-400 font-semibold">52, Avas Vikas Colony, Near Bijli Ghar Lal Taal, Jail Road, Aligarh</span>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default ServicesPage;