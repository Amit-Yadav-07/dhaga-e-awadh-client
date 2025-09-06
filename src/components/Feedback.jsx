import React from 'react'
import Slider from 'react-slick';
import { settings } from './settings';
import { testimonials } from '../Data';

const Feedback = () => {
    // Enhanced settings for testimonial slider
    const feedbackSettings = {
        ...settings,
        speed: 800,
        slidesToShow: 3,
        slidesToScroll: 1,
        cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        pauseOnHover: true,
        swipeToSlide: true,
        centerMode: true,
        centerPadding: '20px',
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        dots: true,
        dotsClass: "slick-dots feedback-dots",
        autoplay: true,
        autoplaySpeed: 4000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    centerMode: false,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    centerMode: false,
                }
            }
        ]
    };

    // Sample testimonial data - replace with your actual data

    return (
        <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-32 left-20 w-80 h-80 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-32 right-20 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
                        What Our
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Customers</span>
                        <br />Say About Us
                    </h2>
                    <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
                        Don't just take our word for it. Here's what our amazing customers have to say about their experience with us.
                    </p>
                    <div className="flex justify-center items-center mt-6 space-x-4">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 20 20">
                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-gray-700 font-semibold">4.9/5 from 2,500+ reviews</span>
                    </div>
                </div>

                {/* Testimonials Slider */}
                <div className="feedback-slider-container">
                    <Slider {...feedbackSettings} className="feedback-slider">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className="px-4">
                                <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden">
                                    {/* Card Content */}
                                    <div className="p-8">
                                        {/* Quote Icon */}
                                        <div className="flex justify-center mb-6">
                                            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-3 rounded-full">
                                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Review Text */}
                                        <p className="text-gray-700 text-lg leading-relaxed mb-6 text-center italic">
                                            "{testimonial.review}"
                                        </p>

                                        {/* Rating Stars */}
                                        <div className="flex justify-center mb-6">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                                </svg>
                                            ))}
                                        </div>

                                        {/* Customer Info */}
                                        <div className="flex items-center justify-center space-x-4">
                                            <div className="relative">
                                                <img
                                                    src={testimonial.image}
                                                    alt={testimonial.name}
                                                    className="w-16 h-16 rounded-full object-cover border-4 border-gradient-to-r from-indigo-500 to-purple-500"
                                                />
                                                {testimonial.verified && (
                                                    <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                                                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                        </svg>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="text-center">
                                                <h4 className="font-bold text-gray-800 text-lg">{testimonial.name}</h4>
                                                <p className="text-gray-600 text-sm">{testimonial.role}</p>
                                                <p className="text-gray-500 text-xs flex items-center justify-center mt-1">
                                                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                    </svg>
                                                    {testimonial.location}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Decorative Elements */}
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full blur-xl"></div>
                                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-pink-400/10 to-cyan-400/10 rounded-full blur-lg"></div>

                                    {/* Hover Border Effect */}
                                    <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300"></div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Trust Indicators */}
                {/* <div className="mt-16 text-center">
                    <div className="flex flex-wrap justify-center items-center space-x-8 space-y-4">
                        <div className="flex items-center space-x-2 text-gray-600">
                            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium self-center">Verified Reviews</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                            <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-medium">100% Authentic</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                            <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">2,500+ Happy Customers</span>
                        </div>
                    </div>
                </div> */}
            </div>

            <style jsx>{`
                .feedback-slider .slick-dots {
                    bottom: -60px;
                }
                
                .feedback-slider .slick-dots li button:before {
                    font-size: 14px;
                    color: #6366f1;
                    opacity: 0.4;
                    transition: all 0.3s ease;
                }
                
                .feedback-slider .slick-dots li.slick-active button:before {
                    opacity: 1;
                    color: #8b5cf6;
                    transform: scale(1.4);
                }
                
                .feedback-slider .slick-dots li:hover button:before {
                    opacity: 0.7;
                    transform: scale(1.2);
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                
                .animation-delay-4000 {
                    animation-delay: 4s;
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
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-6 z-20 
                       bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600
                       text-white shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-full p-4 group"
            onClick={onClick}
        >
            <svg
                className="w-5 h-5 transform group-hover:scale-110 transition-transform"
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
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-6 z-20 
                       bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600
                       text-white shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-full p-4 group"
            onClick={onClick}
        >
            <svg
                className="w-5 h-5 transform group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </button>
    );
};

export default Feedback;