'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { blogs } from '@/lib/blogs';

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-cyan-900/30 to-slate-900 text-white">
      <Navigation />

      <section className="pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 cyber-grid" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center justify-center glass text-cyan-300 px-6 py-2 rounded-full text-sm font-semibold mb-4 border border-cyan-400/40">
              Printing Insights
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-4">
              Latest <span className="text-cyan-400">Blogs</span> on Digital Printing
            </h1>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Learn how professional printing, lamination, blueprint and map services in Aligarh help businesses and individuals present their ideas with clarity and impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl border border-cyan-400/20 overflow-hidden flex flex-col bg-slate-900/60"
              >
                <div className="h-52 w-full overflow-hidden bg-black/40">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-xl md:text-2xl font-bold mb-3 text-white">
                    {blog.title}
                  </h2>
                  <p className="text-gray-300 text-sm mb-5 line-clamp-4">
                    {blog.excerpt}
                  </p>

                  <div className="mt-auto flex justify-between items-center">
                    <span className="text-sm text-gray-400">By {blog.author}</span>
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="inline-flex items-center gap-2 text-cyan-300 hover:text-white font-semibold text-sm"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
