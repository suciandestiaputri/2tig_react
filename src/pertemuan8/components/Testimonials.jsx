import React from 'react';

export default function Testimonials() {
    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-black mb-10">Ulasan Pengguna</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-green-50 p-8 rounded-[2rem] border border-green-100">
                    <p className="text-lg font-medium text-green-900 italic">"Rasanya bener-bener autentik, porsinya pas buat makan siang di kantor."</p>
                    <h4 className="mt-6 font-bold text-green-900">— Suci A.</h4>
                </div>
                <div className="bg-purple-50 p-8 rounded-[2rem] border border-purple-100">
                    <p className="text-lg font-medium text-purple-900 italic">"Packaging-nya rapi banget! Nggak tumpah sama sekali pas pengiriman."</p>
                    <h4 className="mt-6 font-bold text-purple-900">— Budi S.</h4>
                </div>
                <div className="bg-yellow-50 p-8 rounded-[2rem] border border-yellow-100">
                    <p className="text-lg font-medium text-yellow-900 italic">"Menu Salmon Mentai-nya juara sih, wajib coba buat pecinta keju!"</p>
                    <h4 className="mt-6 font-bold text-yellow-900">— Rani K.</h4>
                </div>
            </div>
        </section>
    );
}