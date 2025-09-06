import React from 'react'

const Box = () => {
    const features = [
        {
            id: 1,
            image: "//www.houseofchikankari.in/cdn/shop/files/1_3ff25eb4-9320-440a-8afc-8a36c9c8f693_160x.png?v=1734595315",
            title: " Premium, Skin-Friendly Fabrics",
            description: "We use only quality fabrics like Pure Chanderi Mal and breathable Rayon that feel as good as they look.",
            gradient: "from-rose-400 to-pink-500",
            bgGradient: "from-rose-50 to-pink-50"
        },
        {
            id: 2,
            image: "//www.houseofchikankari.in/cdn/shop/files/2_1_66e2641d-a28b-4ce8-83a1-00b7c4deeda4_160x.png?v=1734595315",
            title: " Heritage Meets Everyday Wear",
            description: " We blend tradition with modern aesthetics to create outfits that belong in both wardrobes and heirlooms.",
            gradient: "from-emerald-400 to-green-500",
            bgGradient: "from-emerald-50 to-green-50"
        },
        {
            id: 3,
            image: "//www.houseofchikankari.in/cdn/shop/files/23_1_3ceb7537-3ee8-4f33-be2c-6c8b8a8d8562_160x.png?v=1734595314",
            title: " Slow Fashion, Made with Care",
            description: " Each garment is produced in limited batches, supporting sustainable practices and fair craftsmanship",
            gradient: "from-blue-400 to-indigo-500",
            bgGradient: "from-blue-50 to-indigo-50"
        },
        {
            id: 4,
            image: "//www.houseofchikankari.in/cdn/shop/files/4_1_e7dc68ce-460c-4a24-a23e-3558f02a6721_160x.png?v=1734595478",
            title: " From Awadh, With Love",
            description: " Rooted in Awadhi culture, our designs celebrate the artistry and charm of true Chikankari",
            gradient: "from-amber-400 to-orange-500",
            bgGradient: "from-amber-50 to-orange-50"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-slate-50 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-1/4 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-3000"></div>
            </div>

            <div className="w-[90%] max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Why Choose
                        <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Us</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Discover what makes our products special and why thousands of customers trust us
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className="group relative"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Main Card */}
                            <div className={`relative bg-gradient-to-br ${feature.bgGradient} p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden border border-white/50`}>
                                {/* Icon Container */}
                                <div className="relative mb-6">
                                    <div className={`w-20 h-20 mx-auto bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                        <img
                                            className="w-12 h-12 filter brightness-0 invert"
                                            src={feature.image}
                                            alt={feature.title}
                                        />
                                    </div>

                                    {/* Floating Ring */}
                                    <div className={`absolute inset-0 w-20 h-20 mx-auto bg-gradient-to-r ${feature.gradient} rounded-2xl opacity-20 animate-ping`}></div>
                                </div>

                                {/* Content */}
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>

                                {/* Hover Glow Effect */}
                                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                            </div>

                            {/* Floating Badge */}
                            <div className="absolute -top-3 -right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                <div className={`bg-gradient-to-r ${feature.gradient} text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-bounce`}>
                                    ✨ Premium
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 relative overflow-hidden">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="group">
                            <div className="text-2xl md:text-1xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                                100% <br /> Handcrafted
                            </div>
                            {/* <div className="text-gray-600 font-medium">Happy Customers</div> */}
                        </div>
                        <div className="group">
                            <div className="text-2xl md:text-1xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                                95% Customer Satisfaction
                            </div>
                            {/* <div className="text-gray-600 font-medium">Unique Designs</div> */}
                        </div>
                        <div className="group">
                            <div className="text-2xl md:text-1xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                                7-Day Dispatch Promise
                            </div>
                            {/* <div className="text-gray-600 font-medium">Satisfaction Rate</div> */}
                        </div>
                        <div className="group">
                            <div className="text-2xl md:text-1xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">
                                10,000+ Stitches in Every Kurti
                            </div>
                            {/* <div className="text-gray-600 font-medium">Average Rating</div> */}
                        </div>
                    </div>

                    {/* Background Decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-400/10 to-cyan-400/10 rounded-full blur-xl"></div>
                </div>

                {/* Decorative Divider */}
                <div className="mt-16 flex items-center justify-center">
                    <div className="flex items-center space-x-4">
                        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-purple-300"></div>
                        <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                        <div className="w-32 h-0.5 bg-gradient-to-r from-purple-300 to-pink-300"></div>
                        <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full animate-pulse animation-delay-500"></div>
                        <div className="w-16 h-0.5 bg-gradient-to-r from-pink-300 to-transparent"></div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .animation-delay-500 {
                    animation-delay: 0.5s;
                }
                .animation-delay-3000 {
                    animation-delay: 3s;
                }
            `}</style>
        </section>
    )
}

export default Box