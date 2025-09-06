import React, { useState } from "react";
import { useGlobalContext } from "../Context";
import {
    FaMapMarkerAlt,
    FaSearch,
    FaHeart,
    FaShoppingCart,
    FaBars,
    FaTimes,
} from "react-icons/fa";

import logo from '../assets/images/logo.png'
import { Link } from "react-router-dom";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { cart } = useGlobalContext()

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);


    return (
        <>
            <header className="w-full bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 sticky top-0 z-50 transition-all duration-300">

                <div className="flex justify-between items-center px-6 w-full max-w-7xl mx-auto py-3 lg:px-8">

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-2xl text-gray-700 hover:text-indigo-600 transition-colors duration-200 z-50 relative"
                        aria-label="Toggle menu"
                    >
                        <div className="relative w-6 h-6">
                            <span className={`absolute inset-0 transition-transform duration-300 ${menuOpen ? 'rotate-45' : ''}`}>
                                {menuOpen ? <FaTimes /> : <FaBars />}
                            </span>
                        </div>
                    </button>

                    {/* Logo */}
                    <div className="flex-shrink-0 transform hover:scale-105 transition-transform duration-200">
                        <Link to="/">
                            <img
                                src={logo}
                                className="h-12 md:h-16 object-contain filter drop-shadow-sm"
                                alt="Dhaga-e-Awadh"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
                        <Link
                            to='/'
                            className="relative text-gray-700 hover:text-indigo-600 font-medium text-sm lg:text-base tracking-wide uppercase transition-colors duration-200 group"
                        >
                            Home
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                        <Link
                            to='/products'
                            className="relative text-gray-700 hover:text-indigo-600 font-medium text-sm lg:text-base tracking-wide uppercase transition-colors duration-200 group"
                        >
                            Products
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                        <Link
                            to='/blog'
                            className="relative text-gray-700 hover:text-indigo-600 font-medium text-sm lg:text-base tracking-wide uppercase transition-colors duration-200 group"
                        >
                            Blog
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                        <Link
                            to='/contact'
                            className="relative text-gray-700 hover:text-indigo-600 font-medium text-sm lg:text-base tracking-wide uppercase transition-colors duration-200 group"
                        >
                            Contact
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link
                            to='/about'
                            className="relative text-gray-700 hover:text-indigo-600 font-medium text-sm lg:text-base tracking-wide uppercase transition-colors duration-200 group"
                        >
                            About Us
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    </nav>

                    {/* Right Icons */}
                    <div className="flex items-center gap-4 lg:gap-6">
                        {/* Search Icon */}
                        <button className="hidden sm:block p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all duration-200 transform hover:scale-110">
                            <FaSearch className="text-lg" />
                        </button>

                        {/* Wishlist */}
                        <button className="relative p-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200 transform hover:scale-110 group">
                            <FaHeart className="text-lg" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                2
                            </span>
                        </button>

                        {/* Cart */}
                        <Link to='/cart' className="relative p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all duration-200 transform hover:scale-110 group">
                            <FaShoppingCart className="text-lg" />
                            <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                                {totalItems}
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                    }`}>
                    <nav className="bg-white/95 backdrop-blur-md border-t border-gray-200/50">
                        <div className="px-6 py-4 space-y-4">
                            <Link
                                to='/'
                                onClick={() => setMenuOpen(false)}
                                className="block text-gray-700 hover:text-indigo-600 font-medium text-base tracking-wide uppercase transition-colors duration-200 py-2 border-b border-gray-100 last:border-b-0"
                            >
                                Home
                            </Link>
                            <Link
                                to='/about'
                                onClick={() => setMenuOpen(false)}
                                className="block text-gray-700 hover:text-indigo-600 font-medium text-base tracking-wide uppercase transition-colors duration-200 py-2 border-b border-gray-100 last:border-b-0"
                            >
                                About Us
                            </Link>
                            <Link
                                to='/products'
                                onClick={() => setMenuOpen(false)}
                                className="block text-gray-700 hover:text-indigo-600 font-medium text-base tracking-wide uppercase transition-colors duration-200 py-2 border-b border-gray-100 last:border-b-0"
                            >
                                Products
                            </Link>
                            <Link
                                to='/contact'
                                onClick={() => setMenuOpen(false)}
                                className="block text-gray-700 hover:text-indigo-600 font-medium text-base tracking-wide uppercase transition-colors duration-200 py-2 border-b border-gray-100 last:border-b-0"
                            >
                                Contact
                            </Link>

                            {/* Mobile Search */}
                            <div className="pt-4">
                                <button className="flex items-center gap-3 text-gray-600 hover:text-indigo-600 font-medium text-base transition-colors duration-200 py-2">
                                    <FaSearch />
                                    Search
                                </button>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Navbar