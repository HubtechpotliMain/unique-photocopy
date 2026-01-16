'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { blogs } from '@/lib/blogs';

interface BlogPostProps {
  params: { slug: string };
}

export default function BlogPost({ params }: BlogPostProps) {
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    notFound();
  }

  const ShareButton = ({ title, text }: { title: string; text: string }) => {
    const handleShare = () => {
      if (navigator.share) {
        navigator.share({
          title,
          text,
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    };

    return (
      <button
        onClick={handleShare}
        className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-900 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
      >
        <Share2 className="h-4 w-4" />
        Share Article
      </button>
    );
  };

  const relatedBlogs = blogs.filter((b) => b.id !== blog!.id).slice(0, 2);

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans antialiased">
      <Navigation />

      {/* Back Button */}
      <div className="pt-24 pb-8 bg-gradient-to-b from-slate-900/80 to-slate-950">
        <div className="container-custom">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-cyan-300 hover:text-white font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>
      </div>

      <article className="pb-20">
        {/* Header */}
        <section className="bg-gradient-to-b from-slate-900/80 to-slate-950 pb-16">
          <div className="container-custom">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-cyan-400/10 text-cyan-300 px-6 py-3 rounded-full text-sm font-semibold mb-6 border border-cyan-400/40">
                {blog!.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                {blog!.title}
              </h1>

              <div className="flex flex-wrap items-center justify-center gap-6 text-gray-300 mb-6">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-cyan-300" />
                  <span className="font-medium">{blog!.author}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="bg-slate-950 pb-16">
          <div className="container-custom">
            <motion.div
              className="max-w-5xl mx-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-cyan-400/20 bg-black/40">
                <img
                  src={blog!.image}
                  alt={blog!.title}
                  className="w-full h-64 md:h-96 object-contain"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="bg-slate-950">
          <div className="container-custom">
            <motion.div
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="bg-slate-900 rounded-2xl shadow-lg p-8 md:p-12 border border-cyan-400/20">
                <div className="prose prose-invert prose-lg max-w-none">
                  <div
                    className="blog-content text-gray-200 leading-relaxed space-y-8"
                    dangerouslySetInnerHTML={{
                      __html: blog!.content
                        .replace(
                          /\*\*(.*?)\*\*/g,
                          '<h2 class="text-2xl md:text-3xl font-bold text-cyan-300 mb-6 mt-10 pb-3 border-b border-cyan-400/40 first:mt-0">$1</h2>'
                        )
                        .split('\n\n')
                        .map((paragraph) => {
                          if (paragraph.includes('<h2')) {
                            return paragraph;
                          }
                          if (paragraph.trim().length === 0) {
                            return '';
                          }
                          return `<p class="mb-5 text-gray-200 leading-relaxed text-base md:text-lg">${paragraph.trim()}</p>`;
                        })
                        .filter((p) => p.length > 0)
                        .join('')
                        .replace(
                          /<a /g,
                          '<a class="text-cyan-300 hover:text-white font-medium underline transition-colors duration-200" '
                        ),
                    }}
                  />
                </div>

                <div className="mt-12 pt-6 border-t border-cyan-400/20 text-center">
                  <h3 className="text-xl font-semibold text-white mb-4">Share this article</h3>
                  <ShareButton title={blog!.title} text={blog!.excerpt} />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Related Blogs Section */}
        {relatedBlogs.length > 0 && (
          <section className="py-16 bg-gradient-to-b from-slate-950 to-slate-900">
            <div className="container-custom">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
                You Might Also <span className="text-cyan-300">Like</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {relatedBlogs.map((relatedBlog) => (
                  <motion.div
                    key={relatedBlog.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <Link
                      href={`/blogs/${relatedBlog.slug}`}
                      className="block bg-slate-900 rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border border-cyan-400/20 hover:border-cyan-300/60 group h-full"
                    >
                      <div className="mb-4 h-32 w-full overflow-hidden rounded-lg bg-black/40">
                        <img
                          src={relatedBlog.image}
                          alt={relatedBlog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <span className="inline-block bg-cyan-400/10 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
                        {relatedBlog.category}
                      </span>
                      <h3 className="font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors line-clamp-2 text-lg">
                        {relatedBlog.title}
                      </h3>
                      <p className="text-gray-300 text-sm line-clamp-3 mb-3">
                        {relatedBlog.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-cyan-300 text-sm font-semibold">
                        Read More
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <Footer />
    </main>
  );
}
