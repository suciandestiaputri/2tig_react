// src/pertemuan8/components/About.jsx
import React from 'react';

export default function About() {
    return (
        <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1 bg-gray-200 rounded-[2.5rem] h-96 overflow-hidden">
                    <img 
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" 
                        className="w-full h-full object-cover" 
                        alt="Restoran Sedap" 
                    />
                </div>
                <div className="order-1 md:order-2">
                    <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">
                        Lebih dari Sekedar <span className="text-orange-600">Aplikasi Makanan.</span>
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        Sedap hadir untuk menghadirkan cita rasa autentik bento ke meja makanmu. Kami bekerja sama dengan koki lokal terbaik untuk memastikan setiap porsi yang sampai ke tanganmu memiliki standar kualitas tinggi dan kesegaran yang terjaga.
                    </p>
                    <div className="flex gap-4">
                        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex-1 text-center">
                            <span className="block text-2xl font-bold text-orange-600">50+</span>
                            <span className="text-sm text-gray-500">Menu Pilihan</span>
                        </div>
                        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex-1 text-center">
                            <span className="block text-2xl font-bold text-orange-600">15m</span>
                            <span className="text-sm text-gray-500">Rata-rata Kirim</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}