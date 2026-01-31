'use client';

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section
            className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-terracotta/20 via-cream to-gold/20"
        >
            <div className="text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1 className="text-5xl md:text-7xl font-playfair text-charcoal mb-4 animate-fade-in">
                        Hadiqa
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-700 mb-2 font-light">
                        Where Flavor Meets Tradition
                    </p>
                    <p className="text-lg text-gray-600 mb-8">
                        Manipal's Premier Dining Destination
                    </p>
                    <a
                        href="/booking"
                        className="inline-block bg-terracotta text-white px-10 py-4 rounded-lg text-lg font-medium hover:bg-terracotta/90 transform hover:scale-105 transition-all shadow-lg"
                    >
                        Reserve Your Table
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
