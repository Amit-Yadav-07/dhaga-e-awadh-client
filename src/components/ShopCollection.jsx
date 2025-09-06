import React from 'react'
import Heading from './Heading'
import Slider from 'react-slick';
import { settings } from './settings';
import img1 from '../assets/images/DEV01480.jpg'
import img2 from '../assets/images/DEV01805.jpg'
import img3 from '../assets/images/DEV01663 copy.jpg'
// import img4 from '../assets/images/chickenkari-5.jpg'
import { Link } from 'react-router-dom'


const ShopCollection = () => {
    // Enhanced settings for better UX
    const enhancedSettings = {
        ...settings,
        speed: 600,
        cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        pauseOnHover: true,
        swipeToSlide: true,
        touchThreshold: 10,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        dots: true,
        dotsClass: "slick-dots custom-collection-dots",
        appendDots: dots => (
            <div className="mt-8">
                <ul className="flex justify-center space-x-2"> {dots} </ul>
            </div>
        ),
    };

    const collections = [
        {
            id: 1,
            title: "Chikankari Kurti",
            subtitle: "Explore our heritage Chanderi Mal Kurtis",
            image: img1,
            gradient: "from-rose-400 via-pink-500 to-purple-600",
            items: "120+ Items"
        },
        {
            id: 2,
            title: "Co-ord Sets",
            subtitle: "Elegance with our rayon Co-ord Sets",
            image: img2,
            gradient: "from-blue-400 via-cyan-500 to-teal-600",
            items: "85+ Items"
        },
        {
            id: 3,
            title: "Festive Special",
            subtitle: "Celebration Ready",
            image: img3,
            gradient: "from-amber-400 via-orange-500 to-red-600",
            items: "95+ Items"
        },
        // {
        //     id: 4,
        //     title: "Designer Series",
        //     subtitle: "Premium Luxury",
        //     image: img4,
        //     gradient: "from-violet-400 via-purple-500 to-indigo-600",
        //     items: "60+ Items"
        // },
        // {
        //     id: 5,
        //     title: "Summer Breeze",
        //     subtitle: "Light & Airy",
        //     image: img3,
        //     gradient: "from-emerald-400 via-green-500 to-lime-600",
        //     items: "15+ Items"
        // }
    ];

    return (
        <section className="py-16 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden w-[90%] mx-auto">
            {/* Background decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
            </div>

            <div className='w-[90%] max-w-7xl mx-auto relative z-10'>
                <Heading text='Shop By Collection' />

                <div className="mt-12">
                    <Slider {...enhancedSettings} className="collection-slider">
                        {collections.map((collection) => (
                            <div key={collection.id} className="px-3">
                                <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                    {/* Main Card */}
                                    <div className="relative h-[auto] bg-white rounded-2xl overflow-hidden">
                                        {/* Image Container */}
                                        <div className="relative h-[380px] overflow-hidden">
                                            <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradien} opacity-90`}></div>
                                            <img
                                                src={collection.image}
                                                alt={collection.title}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" loading='lazy'
                                            />

                                            {/* Overlay Content */}
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>

                                            {/* Items Badge */}
                                            <div className="absolute top-4 right-4">
                                                <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                                                    {collection.items}
                                                </span>
                                            </div>

                                            {/* Floating Elements */}
                                            <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                                            </div>
                                        </div>

                                        {/* Content Section */}
                                        <div className="p-6 bg-white">
                                            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
                                                {collection.title}
                                            </h3>
                                            <p className="text-gray-600 mb-4 text-sm">
                                                {collection.subtitle}
                                            </p>

                                            {/* CTA Button */}
                                            <Link to='/products' className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white py-2.5 px-4 rounded-lg font-medium 
                                                             hover:from-gray-900 hover:to-black transform hover:scale-105 transition-all duration-300 
                                                             shadow-lg hover:shadow-xl">
                                                Explore Collection
                                                <svg className="inline-block ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Link>
                                        </div>

                                        {/* Decorative Elements */}
                                        <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl"></div>
                                        <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-lg"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>

            <style jsx>{`
                .collection-slider .slick-dots {
                    bottom: -50px;
                }
                
                .collection-slider .slick-dots li button:before {
                    font-size: 12px;
                    color: #64748b;
                    opacity: 0.5;
                    transition: all 0.3s ease;
                }
                
                .collection-slider .slick-dots li.slick-active button:before {
                    opacity: 1;
                    color: #3B82F6;
                    transform: scale(1.3);
                }
                
                .collection-slider .slick-dots li:hover button:before {
                    opacity: 0.8;
                    transform: scale(1.1);
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }
            `}</style>
        </section>
    )
}


// Custom Arrow Components
const CustomPrevArrow = (props) => {
    const { onClick } = props;
    return (
        <button
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-20 
                       bg-white shadow-xl hover:shadow-2xl transition-all duration-300 rounded-full p-3 group
                       border border-gray-100 hover:border-gray-200"
            onClick={onClick}
        >
            <svg
                className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
    );
};

const CustomNextArrow = (props) => {
    const { onClick } = props;
    return (
        <button
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-20 
                       bg-white shadow-xl hover:shadow-2xl transition-all duration-300 rounded-full p-3 group
                       border border-gray-100 hover:border-gray-200"
            onClick={onClick}
        >
            <svg
                className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </button>
    );
};

export default ShopCollection