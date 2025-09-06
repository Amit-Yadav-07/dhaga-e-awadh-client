import React from 'react'
import subBanner from '../assets/images/sub-banner.jpg'

const SubBanner = () => {
    return (
        <section className="relative my-16 overflow-hidden">
            {/* Main Banner Container */}
            <div className="relative group">
                {/* Background with Gradient Overlay */}
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                    {/* Animated Background Elements */}
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 bg-red-500 via-yellow-300/10 to-orange-400/20 animate-pulse"></div>

                    {/* Main Image */}
                    <figure className="relative">
                        <img
                            src={subBanner}
                            alt="Classic Whites Collection"
                            className="w-full h-auto transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                        />

                        {/* Gradient Overlays */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-yellow-400/10"></div>
                    </figure>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center transform group-hover:scale-105 transition-transform duration-500">

                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-16 h-16 bg-amber-400/20 rounded-full blur-lg animate-pulse animation-delay-2000"></div>
                    <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-yellow-300/15 rounded-full blur-md animate-pulse animation-delay-4000"></div>

                    {/* Floating Particles */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-white/40 rounded-full animate-float"></div>
                        <div className="absolute top-2/3 left-1/4 w-1.5 h-1.5 bg-amber-300/60 rounded-full animate-float animation-delay-1000"></div>
                        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-yellow-200/50 rounded-full animate-float animation-delay-3000"></div>
                    </div>
                </div>

                {/* Border Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 p-1 opacity-0 group-hover:opacity-50 transition-opacity duration-500">
                    <div className="w-full h-full bg-transparent rounded-3xl"></div>
                </div>
            </div>

            {/* Bottom Accent */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full shadow-lg"></div>

            <style jsx>{`
                .animation-delay-1000 {
                    animation-delay: 1s;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-3000 {
                    animation-delay: 3s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }

                @keyframes float {
                    0%, 100% { 
                        transform: translateY(0px) rotate(0deg); 
                        opacity: 0.7;
                    }
                    50% { 
                        transform: translateY(-20px) rotate(180deg); 
                        opacity: 1;
                    }
                }

                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>
        </section>
    )
}

export default SubBanner