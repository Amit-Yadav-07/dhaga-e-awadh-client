import React from 'react';
import Heading from './Heading'; // Assuming your Heading component is well-designed

import blogImgOne from '../assets/images/DEV01712.jpg'

const Blog = () => {
    // Static blog post data
    const blogPosts = [
        {
            id: 1,
            title: 'A Beginner’s Guide to Buying Chikankari Kurtas Online',
            excerpt: ' New to the world of Chikankari? This guide simplifies your shopping journey—what to look for, how to spot real handcrafted pieces, and the fabrics that feel as good as they look. Discover tips to buy Chikankari kurtas for women with confidence.',
            imageUrl: blogImgOne,
            date: 'May 20, 2025',
            category: 'Heritage',
        },
        {
            id: 2,
            title: 'What Makes Pure Cotton Chikankari Suits So Loved?',
            excerpt: " There's a reason cotton Chikankari suits never go out of style.In this blog, we explore their breathable beauty, the appeal of handmade Chikankari kurtas, and why they're a must- have in your wardrobe",
            imageUrl: blogImgOne,
            date: 'May 15, 2025',
            category: 'Sustainability',
        },
        {
            id: 3,
            title: 'How to Style Chikankari Co-Ord Sets for Any Occasion',
            excerpt: ' From brunches to weddings, Chikankari co-ord sets are surprisingly versatile. This style guide walks you through how to make the most of your co-ords, with seasonal tips and styling ideas you’ll love.',
            imageUrl: blogImgOne,
            date: 'May 10, 2025',
            category: 'Community',
        },
        {
            id: 4,
            title: 'The Legacy of Chikankari: A Brief History of India’s Heritage Embroidery',
            excerpt: "Chikankari is more than embroidery—it’s a centuries-old craft passed down through generations. Learn about its origins, journey through Awadh, and how modern artisans are keeping the tradition alive.",
            imageUrl: blogImgOne,
            date: 'May 05, 2025',
            category: 'Design',
        },
        {
            id: 5,
            title: 'Chikankari Kurtas for Women: Wardrobe Staples That Never Fail',
            excerpt: "Easy to wear, elegant to look at—Chikankari kurtas are the timeless pieces your closet needs. This blog covers why every woman should own at least one and how to wear it across seasons.",
            imageUrl: blogImgOne,
            date: 'April 28, 2025',
            category: 'Craftsmanship',
        },
        {
            id: 6,
            title: ' How to Identify Genuine Handmade Chikankari Kurtas',
            excerpt: "Real Chikankari tells a story in every stitch. We break down how to spot authentic handmade Chikankari kurtas, common red flags in mass-produced ones, and why handmade still matters.",
            imageUrl: blogImgOne,
            date: 'April 22, 2025',
            category: 'Collections',
        },
    ];

    // BlogPostCard Component for reusability
    const BlogPostCard = ({ title, excerpt, imageUrl, date, category }) => {
        return (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-[1.02] transition-all duration-300 ease-in-out group cursor-pointer border border-gray-100">
                <figure className="h-52 overflow-hidden">
                    <img
                        src={imageUrl}
                        alt={title}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    />
                </figure>
                <div className="p-6">
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                        <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full font-medium">{category}</span>
                        <span>{date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-teal-700 transition-colors duration-300">
                        {title}
                    </h3>
                    <p className="text-gray-700 text-base leading-relaxed mb-4">
                        {excerpt}
                    </p>
                    <a href="#" className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-800 transition-colors duration-300">
                        Read More
                        <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                    </a>
                </div>
            </div>
        );
    };

    return (
        <div className="overflow-x-hidden bg-gray-50 font-sans pb-20">
            {/* Blog Hero Section */}
            <div className="py-20 md:py-28 bg-gradient-to-br from-teal-500 to-teal-700 text-white text-center shadow-lg">
                <Heading text="Our Latest Insights" className="text-white text-4xl md:text-5xl font-extrabold" />
                <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto opacity-90 px-4">
                    Explore articles on traditional crafts, sustainable practices, and the stories behind our creations.
                </p>
            </div>

            {/* Blog Posts Grid Section */}
            <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {blogPosts.map((post) => (
                        <BlogPostCard
                            key={post.id}
                            title={post.title}
                            excerpt={post.excerpt}
                            imageUrl={post.imageUrl}
                            date={post.date}
                            category={post.category}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Blog;