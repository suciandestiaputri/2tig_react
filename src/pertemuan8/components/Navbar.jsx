import React from 'react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-[100] bg-black/40 backdrop-blur-md border-b border-white/10">
            {/* Menggunakan grid atau flex dengan lebar yang seimbang */}
            <div className="w-full px-8 md:px-16 h-24 flex items-center">
                
                {/* 1. Bagian Kiri (Logo) - Diberi basis agar seimbang */}
                <div className="flex-1">
                    <div className="text-3xl font-black text-white tracking-tighter inline-block">
                        SEDAP<span className="text-orange-500">.</span>
                    </div>
                </div>

                {/* 2. Bagian Tengah (Menu) - Benar-benar di pusat layar */}
                <div className="flex-[2] flex justify-center">
                    <div className="flex gap-10 font-black text-white uppercase text-[12px] tracking-[0.2em]">
                        <a href="#" className="hover:text-orange-400 transition duration-300">Home</a>
                        <a href="#about" className="hover:text-orange-400 transition duration-300">About</a>
                        <a href="#menu" className="hover:text-orange-400 transition duration-300">Menu</a>
                        <a href="#" className="hover:text-orange-400 transition duration-300">Testimoni</a>
                    </div>
                </div>

                {/* 3. Bagian Kanan (Reservation) - Diberi basis yang sama dengan kiri */}
                <div className="flex-1 flex justify-end">
                    <button className="border-2 border-[#B08E4F] bg-[#B08E4F]/10 text-white px-7 py-2 text-[11px] font-bold uppercase hover:bg-[#B08E4F] transition-all duration-300">
                        Reservation
                    </button>
                </div>

            </div>
        </nav>
    );
}