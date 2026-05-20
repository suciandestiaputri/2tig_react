import React from 'react';
import GuestLayout from '../layouts/GuestLayout';
import Hero from '../components/Hero';
import About from '../components/About'; 
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';

export default function LandingPage() {
    return (
        <GuestLayout>
            <Hero />
            <div className="relative z-20 bg-white"> {/* Paksa komponen bawah muncul dengan z-index */}
                <About /> 
                <FeaturedProducts />
                <Testimonials />
            </div>
        </GuestLayout>
    );
}