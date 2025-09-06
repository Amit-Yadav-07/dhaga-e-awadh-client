import React from 'react'
import Heading from './Heading'
import Slider from 'react-slick'
import { settings } from './settings'

const NewsSection = () => {
    // Enhanced settings for news slider
    const newsSettings = {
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
        dotsClass: "slick-dots news-dots",
        autoplay: true,
        autoplaySpeed: 5000,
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

    // Enhanced news data with additional properties
    const newsItems = [
        {
            id: 1,
            image: "//www.houseofchikankari.in/cdn/shop/files/2_b5bda98b-e982-48b0-a6d4-7841c76dac76.png?v=1675745539",
            title: "Featured in Vogue Magazine",
            subtitle: "Our Latest Collection Makes Headlines",
            description: "Discover how our traditional chikankari work is revolutionizing modern fashion",
            date: "March 2024",
            category: "Fashion News",
            readTime: "3 min read",
            gradient: "from-pink-500 to-rose-600"
        },
        {
            id: 2,
            image: "//www.houseofchikankari.in/cdn/shop/files/8_835c5027-a644-4545-a392-bc6a587818f1.png?v=1674115377",
            title: "Celebrity Endorsement",
            subtitle: "Bollywood Stars Love Our Designs",
            description: "See which celebrities are choosing our exclusive chikankari pieces for red carpet events",
            date: "February 2024",
            category: "Celebrity",
            readTime: "4 min read",
            gradient: "from-purple-500 to-indigo-600"
        },
        {
            id: 3,
            image: "//www.houseofchikankari.in/cdn/shop/files/2_b5bda98b-e982-48b0-a6d4-7841c76dac76.png?v=1675745539",
            title: "Award Recognition",
            subtitle: "Excellence in Traditional Craftsmanship",
            description: "We're honored to receive the National Award for preserving traditional art forms",
            date: "January 2024",
            category: "Awards",
            readTime: "5 min read",
            gradient: "from-blue-500 to-cyan-600"
        },
        {
            id: 4,
            image: "//www.houseofchikankari.in/cdn/shop/files/8_835c5027-a644-4545-a392-bc6a587818f1.png?v=1674115377",
            title: "Sustainable Fashion",
            subtitle: "Leading the Eco-Friendly Movement",
            description: "Learn about our commitment to sustainable and ethical fashion practices",
            date: "December 2023",
            category: "Sustainability",
            readTime: "6 min read",
            gradient: "from-green-500 to-emerald-600"
        },
        {
            id: 5,
            image: "//www.houseofchikankari.in/cdn/shop/files/2_b5bda98b-e982-48b0-a6d4-7841c76dac76.png?v=1675745539",
            title: "International Expansion",
            subtitle: "Taking Indian Heritage Global",
            description: "Our journey of bringing authentic chikankari to fashion capitals worldwide",
            date: "November 2023",
            category: "Business",
            readTime: "4 min read",
            gradient: "from-orange-500 to-red-600"
        },
        {
            id: 6,
            image: "//www.houseofchikankari.in/cdn/shop/files/8_835c5027-a644-4545-a392-bc6a587818f1.png?v=1674115377",
            title: "Artisan Spotlight",
            subtitle: "Meet Our Master Craftspeople",
            description: "Stories of the talented artisans who bring our beautiful designs to life",
            date: "October 2023",
            category: "Culture",
            readTime: "7 min read",
            gradient: "from-teal-500 to-blue-600"
        },
        {
            id: 7,
            image: "//www.houseofchikankari.in/cdn/shop/files/2_b5bda98b-e982-48b0-a6d4-7841c76dac76.png?v=1675745539",
            title: "Fashion Week Debut",
            subtitle: "Runway Success Story",
            description: "Our stunning debut at International Fashion Week receives standing ovation",
            date: "September 2023",
            category: "Fashion Shows",
            readTime: "5 min read",
            gradient: "from-violet-500 to-purple-600"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-gray-50 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
            </div>

            <div className="relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <Heading text="We've got news for you!" />
                    <p className="text-gray-600 text-xl max-w-3xl mx-auto mt-6 leading-relaxed">
                        Stay updated with our latest achievements, collaborations, and exciting developments in the world of fashion
                    </p>
                    <div className="flex justify-center items-center mt-8 space-x-4">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                            🔥 Trending Now
                        </div>
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                            ✨ Latest Updates
                        </div>
                    </div>
                </div>

                {/* News Slider */}
                <div className='w-[90%] max-w-7xl mx-auto'>
                    <Slider {...newsSettings} className="news-slider">
                        {newsItems.map((item) => (
                            <div key={item.id} className="px-4">
                                <article className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden">
                                    {/* Image Container */}
                                    <div className="relative overflow-hidden rounded-t-3xl">
                                        <img
                                            className='w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700'
                                            src={item.image}
                                            alt={item.title}
                                        />

                                        {/* Gradient Overlay */}
                                        <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}></div>

                                        {/* Category Badge */}
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                                {item.category}
                                            </span>
                                        </div>

                                        {/* Date Badge */}
                                        <div className="absolute top-4 right-4">
                                            <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                                                {item.date}
                                            </span>
                                        </div>

                                        {/* Overlay Content */}
                                        <div className="absolute inset-0 flex items-end p-6">
                                            <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
                                                    {item.title}
                                                </h3>
                                                <p className="text-lg opacity-90 drop-shadow-md">
                                                    {item.subtitle}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Read More Button Overlay */}
                                        {/* <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                                            <button className="bg-white text-gray-800 px-6 py-3 rounded-full font-semibold shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-gray-100">
                                                Read Full Story
                                                <svg className="inline-block ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </button>
                                        </div> */}
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-6 bg-gradient-to-br from-white to-gray-50">
                                        {/* Description */}
                                        <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                                            {item.description}
                                        </p>

                                        {/* Meta Information */}
                                        <div className="flex items-center justify-between text-sm text-gray-500">
                                            <div className="flex items-center space-x-4">
                                                <span className="flex items-center">
                                                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                    </svg>
                                                    {item.readTime}
                                                </span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <button className="text-gray-400 hover:text-red-500 transition-colors">
                                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                                    </svg>
                                                </button>
                                                <button className="text-gray-400 hover:text-blue-500 transition-colors">
                                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Decorative Elements */}
                                    <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
                                </article>
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Newsletter Subscription */}
                <div className="max-w-4xl mx-auto mt-20">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white text-center relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-4">Stay In The Loop!</h3>
                            <p className="text-lg opacity-90 mb-6">
                                Subscribe to our newsletter and never miss the latest news, updates, and exclusive offers
                            </p>
                            {/* <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="flex-1 px-4 py-3 rounded-full text-gray-800 border-none outline-none"
                                />
                                <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                                    Subscribe Now
                                </button>
                            </div> */}
                        </div>

                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .news-slider .slick-dots {
                    bottom: -60px;
                }
                
                .news-slider .slick-dots li button:before {
                    font-size: 14px;
                    color: #3B82F6;
                    opacity: 0.4;
                    transition: all 0.3s ease;
                }
                
                .news-slider .slick-dots li.slick-active button:before {
                    opacity: 1;
                    color: #8B5CF6;
                    transform: scale(1.4);
                }
                
                .news-slider .slick-dots li:hover button:before {
                    opacity: 0.7;
                    transform: scale(1.2);
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                
                .animation-delay-4000 {
                    animation-delay: 4s;
                }

                .line-clamp-3 {
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 3;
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
                       bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600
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
                       bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600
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

export default NewsSection;