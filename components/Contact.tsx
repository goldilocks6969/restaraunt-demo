export default function Contact() {
    return (
        <section className="py-16 md:py-24 bg-white" id="contact">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
                <h2 className="text-3xl md:text-4xl font-playfair text-charcoal text-center mb-12">
                    Visit Us
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Map Placeholder */}
                    <div className="bg-gray-200 rounded-xl h-64 md:h-96 flex items-center justify-center">
                        <div className="text-center text-gray-600">
                            <p className="text-lg mb-2">📍</p>
                            <p className="text-sm">Interactive Map</p>
                            <p className="text-xs mt-2">Smrithi Bhavan, Madhuvan Serai Building</p>
                            <p className="text-xs">Manipal, Karnataka 576104</p>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-semibold text-terracotta mb-3 flex items-center gap-2">
                                <span>📍</span> Location
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                Smrithi Bhavan, Madhuvan Serai Building<br />
                                Behind T.M.A. Pai Park, Eshwar Nagar<br />
                                Manipal, Karnataka 576104
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-terracotta mb-3 flex items-center gap-2">
                                <span>📞</span> Contact
                            </h3>
                            <p className="text-gray-700">
                                Phone: <a href="tel:08204294455" className="hover:text-terracotta font-medium">0820-4294455</a>
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-terracotta mb-3 flex items-center gap-2">
                                <span>🕐</span> Opening Hours
                            </h3>
                            <p className="text-gray-700">
                                <strong>Monday - Sunday</strong><br />
                                10:00 AM - 11:00 PM
                            </p>
                            <p className="text-sm text-gray-600 mt-2">
                                Open all days of the week
                            </p>
                        </div>

                        <div className="pt-6">
                            <a
                                href="/booking"
                                className="inline-block bg-terracotta text-white px-8 py-3 rounded-lg hover:bg-terracotta/90 font-medium transform hover:scale-105 transition-all w-full md:w-auto text-center"
                            >
                                Book a Table Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
