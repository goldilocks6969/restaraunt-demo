'use client';

import React from 'react';
import Navigation from './Navigation';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col font-sans text-charcoal bg-cream">
            {/* Navbar */}
            <Navigation />

            <main className="flex-grow">{children}</main>

            {/* Footer */}
            <footer className="bg-[#EAE4DA] text-charcoal py-16">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                    <div>
                        <h3 className="font-serif text-2xl text-terracotta mb-4">Hadiqa</h3>
                        <p className="text-charcoal/70 leading-relaxed font-light">
                            Where Flavor Meets Tradition. Manipal's Premier Dining Destination.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-medium mb-4 tracking-widest uppercase text-terracotta">Contact</h4>
                        <p className="text-charcoal/70 mb-2">Smrithi Bhavan, Madhuvan Serai Building</p>
                        <p className="text-charcoal/70 mb-2">Manipal, Karnataka 576104</p>
                        <p className="text-charcoal/70 mb-2">0820-4294455</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-medium mb-4 tracking-widest uppercase text-terracotta">Hours</h4>
                        <p className="text-charcoal/70 mb-2">Monday - Sunday</p>
                        <p className="text-charcoal/70 mb-2">10:00 AM - 11:00 PM</p>
                        <div className="flex justify-center md:justify-start space-x-4 mt-6">
                            <Facebook className="w-5 h-5 text-terracotta hover:text-sage transition-colors cursor-pointer" />
                            <Instagram className="w-5 h-5 text-terracotta hover:text-sage transition-colors cursor-pointer" />
                            <Twitter className="w-5 h-5 text-terracotta hover:text-sage transition-colors cursor-pointer" />
                        </div>
                    </div>
                </div>
                <div className="border-t border-charcoal/10 mt-12 pt-8 text-center text-charcoal/50 text-sm font-light">
                    © {new Date().getFullYear()} Hadiqa. All rights reserved.
                </div>
            </footer>
        </div>
    );
}

