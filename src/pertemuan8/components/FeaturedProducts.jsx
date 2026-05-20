import React from 'react';

const menus = [
    { id: 1, title: 'Chicken Teriyaki Bento', price: '45k', tag: 'Best Seller', size: 'large', color: 'bg-white' },
    { id: 2, title: 'Salmon Mentai', price: '65k', tag: 'Premium', size: 'small', color: 'bg-blue-50' },
    { id: 3, title: 'Beef Yakiniku', price: '55k', tag: 'Favorite', size: 'small', color: 'bg-orange-50' },
    { id: 4, title: 'Gyoza Platter', price: '30k', tag: 'Side Dish', size: 'medium', color: 'bg-gray-900 text-white' },
];

export default function FeaturedProducts() {
    return (
        <section id="menu" className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-black mb-10">Menu Unggulan ✨</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[240px]">
                {menus.map((item) => (
                    <div key={item.id} className={`p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-lg transition ${item.color} ${
                        item.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                        item.size === 'medium' ? 'md:col-span-2' : ''
                    }`}>
                        <div>
                            <span className="text-xs font-bold uppercase opacity-60 tracking-widest">{item.tag}</span>
                            <h3 className="text-2xl font-bold mt-2">{item.title}</h3>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-2xl font-black">{item.price}</span>
                            <button className="bg-orange-500 text-white p-3 rounded-2xl group-hover:scale-110 transition">
                                →
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}