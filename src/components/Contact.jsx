import React from 'react'
import Heading from './Heading';
import contactImg from '../assets/images/contact-img.jpg'

const Contact = () => {
    return (
        <div className="overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 min-h-screen">

            {/* Hero Contact Section */}
            <section className="relative py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">

                    {/* Background Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-emerald-400/20 to-blue-600/20 rounded-full blur-3xl"></div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">

                        {/* Image Section */}
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-all duration-500"></div>
                            <figure className="relative h-[450px] lg:h-[650px] rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src={contactImg}
                                    className='w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700'
                                    alt="contact-work"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                            </figure>
                        </div>

                        {/* Contact Information Section */}
                        <div className="relative">
                            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 lg:p-12 shadow-2xl border border-white/20">

                                <div className="mb-12">
                                    <Heading text="Get in Touch" />
                                    <p className="text-gray-600 mt-4 text-lg leading-relaxed">
                                        Ready to connect? Here's how you can reach us. We'd love to hear from you.
                                    </p>
                                </div>

                                <div className="space-y-8">

                                    {/* Email Section */}
                                    <div className="group relative">
                                        <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                                        <div className="relative flex items-start space-x-4 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-lg">
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg font-semibold text-gray-800 mb-1">Email</h3>
                                                <p className="text-gray-600 text-sm mb-2">Drop us a line anytime</p>
                                                <a
                                                    href="mailto:dhagaeawadh@gmail.com"
                                                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 text-lg"
                                                >
                                                    dhagaeawadh@gmail.com
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Phone Section */}
                                    <div className="group relative">
                                        <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                                        <div className="relative flex items-start space-x-4 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100 hover:border-emerald-200 transition-all duration-300 hover:shadow-lg">
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                    </svg>
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg font-semibold text-gray-800 mb-1">Phone</h3>
                                                <p className="text-gray-600 text-sm mb-2">Call us during business hours</p>
                                                <a
                                                    href="tel:+918840876455"
                                                    className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200 text-lg"
                                                >
                                                    +91 8840876455
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Address Section */}
                                    <div className="group relative">
                                        <div className="absolute -inset-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                                        <div className="relative flex items-start space-x-4 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100 hover:border-purple-200 transition-all duration-300 hover:shadow-lg">
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg font-semibold text-gray-800 mb-1">Address</h3>
                                                <p className="text-gray-600 text-sm mb-2">Visit us at our office</p>
                                                <address className="text-purple-600 font-medium not-italic text-lg leading-relaxed">
                                                    529KA/720 Khurram Nagar<br />
                                                    Lucknow, Uttar Pradesh<br />
                                                    226022, India
                                                </address>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                {/* Business Hours */}
                                <div className="mt-12 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-100">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                                        <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Business Hours
                                    </h3>
                                    <div className="grid sm:grid-cols-2 gap-3 text-gray-600">
                                        <div>
                                            <span className="font-medium">Monday - Friday:</span> 9:00 AM - 6:00 PM
                                        </div>
                                        <div>
                                            <span className="font-medium">Saturday:</span> 10:00 AM - 4:00 PM
                                        </div>
                                        <div className="sm:col-span-2">
                                            <span className="font-medium">Sunday:</span> Closed
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                            Find Us Here
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Located in the heart of Lucknow, we're always ready to welcome you for a coffee and great conversation.
                        </p>
                    </div>

                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition-all duration-500"></div>
                        <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                            <iframe
                                className="w-full h-full transition-all duration-300 hover:contrast-110"
                                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d81725.59102184745!2d80.88184318167598!3d26.848368212517457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s529KA%2F720%20KHURRAM%20NAGAR%20LUCKNOW%C2%A0226022!5e1!3m2!1sen!2sin!4v1747913108400!5m2!1sen!2sin"
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Office Location"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;