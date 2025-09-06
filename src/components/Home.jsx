import React from 'react'
import SimpleSlider from './Slider'
import ShopCollection from './ShopCollection'
import BestSeller from './BestSeller'
import SubBanner from './SubBanner'
import ShopByFabric from './ShopByFabric'
import Feedback from './Feedback'
import Box from './Box'
import Reviews from './Reviews'
import NewsSection from './NewsSection'
import SupportingBanner from './SupportingBanner'

const Home = () => {
    return (
        <>
            <SimpleSlider />
            <ShopCollection />
            {/* <BestSeller /> */}
            <SubBanner />
            <ShopByFabric />
            <SupportingBanner />
            <Box />
            <Feedback />
            {/* <Reviews /> */}
            {/* <NewsSection /> */}

        </>

    )
}

export default Home