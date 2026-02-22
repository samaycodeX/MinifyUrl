import React from 'react'
import Navbar from '../shared/Navbar'
import HeroSection from './HeroSection'
import Footer from '../shared/Footer'
import useGetAllUrls from '@/hooks/getAllUrls'

const Home = () => {
   useGetAllUrls();
  return (
    <div>
        <Navbar />
        <HeroSection />
        <Footer />
    </div>
  )
}

export default Home