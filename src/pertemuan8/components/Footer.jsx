import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-white py-12 px-6 border-t border-gray-100">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-xl font-black text-orange-600">SEDAP.</div>
                <p className="text-gray-500 text-sm">© 2026 Sedap App. Politeknik Caltex Riau.</p>
                <div className="flex gap-6 text-gray-400">
                    <span className="hover:text-orange-600 cursor-pointer">Instagram</span>
                    <span className="hover:text-orange-600 cursor-pointer">Twitter</span>
                </div>
            </div>
        </footer>
    );
}