import React from 'react'
import HeroBanner from './HeroBanner'
import PopularDestination from './PopularDestination'
import RecentlyAdded from './RecentlyAdded'
import MostPopularHotels from './MostPopularHotels'
import WhyChooseUs from './WhyChooseUs'
import AppPromo from './AppPromo'
import NewsSection from './NewsSection'

function Home() {
  return (
    <div>
      <HeroBanner />
      <PopularDestination />
      <RecentlyAdded />
      <MostPopularHotels />
      <WhyChooseUs />
      <AppPromo />
      <NewsSection />
    </div>
  )
}

export default Home