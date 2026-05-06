import React from 'react'
import Hero from '../component/Layout/Hero'
import About from '../component/Layout/About'
import Services from '../component/Layout/Services'
import Doctors from '../component/Layout/Doctors'
import Blogs from '../component/Layout/Blogs'

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <Doctors />
      <Blogs />
    </div>
  )
}

export default Home
