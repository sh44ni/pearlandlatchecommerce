import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Frequently Asked Questions | Pearl & Latch',
    description: 'Find answers to common questions about Pearl & Latch, our premium ladies handbags, shipping, and more.',
};

export default function FAQPage() {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-[#1f2850] mb-4">Frequently Asked Questions</h1>
                    <p className="text-xl text-gray-600">Pearl & Latch — Your Questions, Answered</p>
                </div>

                <div className="space-y-12">
                    {/* About Section */}
                    <section className="bg-white rounded-2xl shadow-sm p-8 text-black">
                        <h2 className="text-2xl font-bold text-[#1f2850] mb-6 flex items-center">
                            <span className="bg-[#1f2850]/10 p-2 rounded-lg mr-3">🏢</span>
                            About Pearl & Latch
                        </h2>
                        <div className="space-y-6">
                            <div className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                                <h3 className="font-bold text-lg text-gray-900 mb-2">What is Pearl & Latch?</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Pearl & Latch is a premium online store for ladies handbags in Pakistan. We specialize in bringing you high-quality, trendy, and durable handbags that elevate your everyday style. Our curated collection focuses on bringing the best value and craftsmanship straight to your doorstep.
                                </p>
                            </div>
                            <div className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                                <h3 className="font-bold text-lg text-gray-900 mb-2">Where is Pearl & Latch located?</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    We are based in Karachi, Sindh, Pakistan. We operate exclusively online and offer nationwide delivery.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Authenticity Section */}
                    <section className="bg-white rounded-2xl shadow-sm p-8 text-black">
                        <h2 className="text-2xl font-bold text-[#1f2850] mb-6 flex items-center">
                            <span className="bg-[#1f2850]/10 p-2 rounded-lg mr-3">✅</span>
                            Quality & Materials
                        </h2>
                        <div className="space-y-6">
                            <div className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                                <h3 className="font-bold text-lg text-gray-900 mb-2">Are your handbags durable?</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Yes! We source directly from trusted manufacturers to ensure premium quality. Our bags are made with high-quality PU leather, canvas, and premium hardware designed to withstand everyday use.
                                </p>
                            </div>
                            <div className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                                <h3 className="font-bold text-lg text-gray-900 mb-2">Are the photos the actual bag?</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    We strive to provide accurate photographs of all our products so you know exactly what you are purchasing.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Ordering & Shipping Section */}
                    <section className="bg-white rounded-2xl shadow-sm p-8 text-black">
                        <h2 className="text-2xl font-bold text-[#1f2850] mb-6 flex items-center">
                            <span className="bg-[#1f2850]/10 p-2 rounded-lg mr-3">📦</span>
                            Ordering & Shipping
                        </h2>
                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 mb-2">How long does delivery take?</h3>
                                    <p className="text-gray-600">3-5 business days for major cities. 5-7 days for other areas.</p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 mb-2">Do you offer Cash on Delivery?</h3>
                                    <p className="text-gray-600">Yes, COD is available nationwide. You pay when the courier delivers.</p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 mb-2">Can I track my order?</h3>
                                    <p className="text-gray-600">Yes. You'll receive tracking details on your provided phone number.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-600 mb-4">Still have questions?</p>
                    <a
                        href="/contact"
                        className="inline-flex items-center justify-center px-8 py-3 bg-[#1f2850] text-white font-semibold rounded-full hover:bg-[#151c38] transition-colors"
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        </div>
    );
}
