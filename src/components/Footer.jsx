import React from 'react'
import logo from '../assets/images/white-logo.png'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <img
                                src={logo}
                                className="h-12 w-auto brightness-110"
                                alt="Dhaga-e-Awadh Logo"
                            />
                        </div>
                        {/* <p className="text-slate-300 leading-relaxed mb-6">
                            ACME Industries Ltd.
                            <br />
                            <span className="text-slate-400 text-sm">
                                Providing reliable tech since 1992
                            </span>
                        </p> */}
                        {/* Social Links */}
                        <div className="flex space-x-4">
                            <a href="https://www.instagram.com/dhagaeawadh?igsh=MTM2NWszZDJiN2FuMQ==" className="text-slate-400 hover:text-white transition-colors duration-200">
                                {/* <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                </svg> */}
                                <svg
                                    className="w-6 h-6"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M7.75 2C4.58 2 2 4.58 2 7.75v8.5C2 19.42 4.58 22 7.75 22h8.5C19.42 22 22 19.42 22 16.25v-8.5C22 4.58 19.42 2 16.25 2h-8.5zM4.5 7.75c0-1.793 1.457-3.25 3.25-3.25h8.5c1.793 0 3.25 1.457 3.25 3.25v8.5c0 1.793-1.457 3.25-3.25 3.25h-8.5c-1.793 0-3.25-1.457-3.25-3.25v-8.5z" />
                                    <path d="M12 7.75A4.25 4.25 0 1 0 12 16.25 4.25 4.25 0 0 0 12 7.75zm0 1.5a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5zM17.5 6.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0z" />
                                </svg>

                            </a>
                            {/* <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                                </svg>
                            </a> */}
                            <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white relative">
                            Useful Link
                            <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-2"></div>
                        </h3>
                        <ul className="space-y-3">
                            <li><Link to='/' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Home</Link></li>
                            <li><Link to='/products' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Products</Link></li>
                            <li><Link to='/blog' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Blog</Link></li>
                            {/* <li><Link to='/contact' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Contact</Link></li> */}
                            {/* <li><Link to='/about' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">About</Link></li> */}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white relative">
                            Company
                            <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-2"></div>
                        </h3>
                        <ul className="space-y-3">
                            <li><Link to='/about' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">About us</Link></li>
                            <li><Link to='/contact' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Contact</Link></li>
                            {/* <li><Link className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Jobs</Link></li> */}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white relative">
                            Legal
                            <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-2"></div>
                        </h3>
                        <ul className="space-y-3">
                            <li><Link to='/terms&condition' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Terms of use</Link></li>
                            <li><Link to='/terms&condition' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Privacy policy</Link></li>
                            {/* <li><Link to='' className="text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200 block">Cookie policy</Link></li> */}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-700/50">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-slate-400 text-sm">
                            © {2025} DhagaEawadh All rights reserved.
                        </p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <p className="text-slate-400 text-sm">
                                Develop By : VichaarboxMedia
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer