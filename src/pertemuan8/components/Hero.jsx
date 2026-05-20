import React from 'react';

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image dengan Overlay Gelap */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070" 
                    className="w-full h-full object-cover" 
                    alt="Background Sedap"
                />
                <div className="absolute inset-0 bg-black/60"></div> {/* Overlay agar teks terbaca */}
            </div>

            {/* Konten Tengah */}
            <div className="relative z-10 text-center px-6">
                <h2 className="text-white text-2xl md:text-4xl font-serif italic mb-4">
                    Hot And Ready To Serve
                </h2>
                <h1 className="text-white text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter">
                    SEDAP<span className="text-orange-500">.</span>
                </h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg mb-8">
                    SEDAP is a restaurant, bar and coffee roastery located on Pekanbaru. 
                    We have awesome recipes and the most talented chefs in town!
                </p>
                <button className="bg-[#B08E4F] hover:bg-[#967942] text-white px-8 py-3 font-bold transition">
                    MORE DETAIL
                </button>
            </div>
        </section>
    );
}