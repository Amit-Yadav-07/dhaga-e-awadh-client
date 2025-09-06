import React from 'react'
import Heading from './Heading'
import story from '../assets/images/timeline-about-baaner.jpg'
import about1 from '../assets/images/about-1.jpg'
import about2 from '../assets/images/about-2.jpg'
import about3 from '../assets/images/about-2.jpg'

const About = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-r from-amber-900 via-orange-800 to-red-900 text-white">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 py-20 text-center">
                    <Heading text='Dhaga E Awadh' />
                    <p className="mt-4 text-lg text-amber-100 max-w-2xl mx-auto px-4">
                        An ode to Awadh, in every weave
                    </p>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-full -translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-red-400/20 to-transparent rounded-full translate-x-24 translate-y-24"></div>
            </div>

            {/* Story Image Section */}
            <section className="py-16">
                <div className="w-[90%] max-w-6xl mx-auto">
                    <figure className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                        <img
                            src={story}
                            className="relative z-10 w-full object-contain rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-500"
                            alt="dhaga-e-awadh story"
                        />
                    </figure>
                </div>
            </section>

            {/* Founders Section Header */}
            <section className="py-12 bg-white/70 backdrop-blur-sm">
                <div className="text-center">
                    <Heading text='Meet Our Founders' />
                    <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mt-4 rounded-full"></div>
                </div>
            </section>

            {/* Founders Content */}
            <section className="py-16 space-y-24">
                {/* First Founder */}
                <div className="w-[90%] max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-12 items-center">
                        <div className="space-y-6 lg:pr-8">
                            <div className="relative">
                                <Heading text='How It All Began' />
                                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-lg font-light">
                                Dhaaga e Awadh started with a simple intention—to preserve the soul of Chikankari and make it part of everyday elegance. What began as a small passion project grew into a brand rooted in heritage, built on trust, and shaped by craftsmanship.
                            </p>
                            <div className="flex space-x-4 pt-4">
                                <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse"></div>
                                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse delay-75"></div>
                                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse delay-150"></div>
                            </div>
                        </div>

                        <figure className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-600 rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                            <img
                                className="relative z-10 w-full h-80 object-cover rounded-2xl shadow-xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-500"
                                src={about1}
                                alt="Founder"
                            />
                        </figure>
                    </div>
                </div>

                {/* Second Founder */}
                <div className="w-[90%] max-w-7xl mx-auto bg-white/30 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-xl">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-12 items-center">
                        <figure className="relative group lg:order-1 order-2">
                            <div className="absolute inset-0 bg-gradient-to-bl from-red-400 to-amber-600 rounded-2xl -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
                            <img
                                className="relative z-10 w-full h-80 object-cover rounded-2xl shadow-xl transform rotate-1 group-hover:rotate-0 transition-transform duration-500"
                                src={about2}
                                alt="Founder"
                            />
                        </figure>

                        <div className="space-y-6 lg:pl-8 lg:order-2 order-1">
                            <div className="relative">
                                <Heading text=' Driven by Purpose, Designed with Heart' />
                                <div className="absolute -right-4 top-0 w-1 h-full bg-gradient-to-b from-red-500 to-amber-500 rounded-full"></div>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-lg font-light">
                                Each collection is a reflection of who we are—rooted in Indian artistry, yet mindful of today’s woman. We work closely with artisans who carry forward the age-old tradition of hand embroidery, ensuring every Dhaaga e Awadh piece tells a story of skill, care, and culture.
                            </p>
                            <div className="flex justify-end space-x-4 pt-4">
                                <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce"></div>
                                <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce delay-75"></div>
                                <div className="w-3 h-3 bg-amber-500 rounded-full animate-bounce delay-150"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Third Founder */}
                <div className="w-[90%] max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-12 items-center">
                        <div className="space-y-6 lg:pr-8">
                            <div className="relative">
                                <Heading text='A Journey Woven Forward' />
                                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-lg font-light">
                                As we grow, we remain committed to authenticity, slow fashion, and the people behind the thread. Dhaaga e Awadh is not just about clothing—it's about continuing a legacy, celebrating handmade beauty, and making Chikankari a part of modern India’s wardrobe.
                            </p>
                            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-shadow duration-300">
                                <span>Learn More</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>

                        <figure className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-red-600 rounded-2xl rotate-2 group-hover:rotate-3 transition-transform duration-500"></div>
                            <img
                                className="relative z-10 w-full h-80 object-cover rounded-2xl shadow-xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-500"
                                src={about3}
                                alt="Founder"
                            />
                        </figure>
                    </div>
                </div>

                {/* <section className="flex bg-red-500 w-[80%] mx-auto">
                    <div>1</div>
                    <div>2</div>
                    <div>3</div>
                </section> */}

            </section>

            {/* Bottom decorative section */}
            <section className="py-16 bg-gradient-to-r from-amber-900 via-orange-800 to-red-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-1/4 w-64 h-64 bg-yellow-400 rounded-full mix-blend-overlay animate-pulse"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-400 rounded-full mix-blend-overlay animate-pulse delay-1000"></div>
                </div>
                <div className="relative z-10 text-center">
                    <h3 className="text-3xl font-bold mb-4">Experience the Legacy</h3>
                    <p className="text-amber-100 max-w-2xl mx-auto px-4">
                        Every thread tells a story, every pattern holds history. Join us in celebrating the timeless art of Awadhi craftsmanship.
                    </p>
                </div>
            </section>

        </div>
    )
}

export default About