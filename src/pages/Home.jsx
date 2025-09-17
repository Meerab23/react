import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Whatwedo from '../components/Whatwedo'
import Aboutus from '../components/Aboutus'
import OurWork from '../components/OurWork'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Header />
        <Hero />
        <Whatwedo />
        <Aboutus />
        <OurWork />
        <Testimonials />
        <Footer />
    </div>
  )
}

export default Home