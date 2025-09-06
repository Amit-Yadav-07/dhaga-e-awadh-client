import React from "react";
import Slider from "react-slick";

import sliderOne from '../assets/banner/Dhaga E Awadh copy.jpg'
import sliderTwo from '../assets/banner/web-banner-2.jpg'
import sliderThree from '../assets/banner/banner-3.jpg'

const SimpleSlider = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 4000,
        fade: true,
        pauseOnHover: true,
        cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        dotsClass: "slick-dots custom-dots",
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />
    };

    return (
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Decorative background elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
                <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
            </div>

            <Slider {...settings} className="hero-slider relative z-10">
                <div className="relative group">
                    <div className="relative overflow-hidden rounded-xl mx-4 shadow-2xl">
                        <img
                            src={sliderOne}
                            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                            alt="Bestseller Collection"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            {/* <h2 className="text-4xl font-bold mb-2 drop-shadow-lg">Bestseller Collection</h2>
                            <p className="text-lg opacity-90 drop-shadow-md">Discover our most loved pieces</p> */}
                        </div>
                    </div>
                </div>

                <div className="relative group">
                    <div className="relative overflow-hidden rounded-xl mx-4 shadow-2xl">
                        <img
                            src={sliderTwo}
                            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                            alt="Soha Collection"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            {/* <h2 className="text-4xl font-bold mb-2 drop-shadow-lg">Soha Collection</h2>
                            <p className="text-lg opacity-90 drop-shadow-md">Elegant designs for every occasion</p> */}
                        </div>
                    </div>
                </div>

                <div className="relative group">
                    <div className="relative overflow-hidden rounded-xl mx-4 shadow-2xl">
                        <img
                            src={sliderThree}
                            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                            alt="Premium Collection"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            {/* <h2 className="text-4xl font-bold mb-2 drop-shadow-lg">Premium Collection</h2>
                            <p className="text-lg opacity-90 drop-shadow-md">Luxury meets tradition</p> */}
                        </div>
                    </div>
                </div>
            </Slider>

            <style jsx>{`
                .hero-slider .slick-dots {
                    bottom: 30px;
                    z-index: 20;
                }
                
                .hero-slider .slick-dots li button:before {
                    font-size: 14px;
                    color: white;
                    opacity: 0.5;
                    transition: all 0.3s ease;
                }
                
                .hero-slider .slick-dots li.slick-active button:before {
                    opacity: 1;
                    color: #3B82F6;
                    transform: scale(1.2);
                }
                
                .hero-slider .slick-dots li button:hover:before {
                    opacity: 0.8;
                    transform: scale(1.1);
                }

                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                
                .animate-blob {
                    animation: blob 7s infinite;
                }
                
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    );
}

// Custom Arrow Components
const CustomPrevArrow = (props) => {
    const { onClick } = props;
    return (
        <button
            className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 rounded-full p-3 group"
            onClick={onClick}
        >
            <svg
                className="w-6 h-6 text-white group-hover:text-blue-200 transition-colors"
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
            className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 rounded-full p-3 group"
            onClick={onClick}
        >
            <svg
                className="w-6 h-6 text-white group-hover:text-blue-200 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </button>
    );
};

export default SimpleSlider;