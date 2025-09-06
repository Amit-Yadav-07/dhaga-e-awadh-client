import React from 'react'
import Navbar from './Navbar'
import { Link, Outlet } from 'react-router-dom'
import Footer from './Footer'
import Whatsapp from '../assets/images/WhatsApp.svg.webp'

const HomeLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
            <div className='fixed z-50 bottom-6 right-6'>
                <Link to='https://api.whatsapp.com/send?phone=918840876455' target='_blank' className='w-auto'><img src={Whatsapp} alt="whatsapp-icon" className='h-[50px]' /></Link>
            </div>
        </>
    )

}

export default HomeLayout