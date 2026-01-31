'use client';

import { useState } from 'react';

export default function Navigation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    <a href="/" className="text-2xl font-playfair text-charcoal">
                        Hadiqa
                    </a>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden text-charcoal"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>

                    {/* Desktop menu */}
                    <div className="hidden md:flex gap-8 items-center">
                        <a href="/#about" className="text-charcoal hover:text-terracotta transition-colors">About</a>
                        <a href="/#menu" className="text-charcoal hover:text-terracotta transition-colors">Menu</a>
                        <a href="/#contact" className="text-charcoal hover:text-terracotta transition-colors">Contact</a>
                        <a
                            href="/booking"
                            className="bg-terracotta text-white px-6 py-2 rounded-lg hover:bg-terracotta/90 transition-colors"
                        >
                            Reserve
                        </a>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 space-y-3">
                        <a href="/#about" className="block text-charcoal hover:text-terracotta py-2">About</a>
                        <a href="/#menu" className="block text-charcoal hover:text-terracotta py-2">Menu</a>
                        <a href="/#contact" className="block text-charcoal hover:text-terracotta py-2">Contact</a>
                        <a
                            href="/booking"
                            className="block bg-terracotta text-white px-6 py-3 rounded-lg hover:bg-terracotta/90 text-center"
                        >
                            Reserve Table
                        </a>
                    </div>
                )}
            </div>
        </nav>
    );
}
