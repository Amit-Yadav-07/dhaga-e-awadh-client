import React from 'react'
import modalVideo from '../assets/images/dhagaEawadhReel.mp4'

const SupportingBanner = () => {
    return (
        <div className="relative w-[90%] h-[500px] mx-auto overflow-hidden rounded-xl shadow-lg mb-10">
            <video
                src={modalVideo}
                autoPlay
                loop
                muted
                // controls
                playsInline
                className="w-full h-full object-cover"
            />
            {/* <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                <h2 className="text-white text-3xl md:text-5xl font-bold drop-shadow-lg">
                    Dhaga-e-Awadh
                </h2>
            </div> */}
        </div>
    )
}

export default SupportingBanner
