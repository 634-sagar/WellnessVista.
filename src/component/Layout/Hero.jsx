import React from 'react'
import { Link } from 'react-router-dom'
import heroImg from '../../assets/main.png'

const Hero = () => {
    return (
        <section className='relative'>
            <img src={heroImg} alt="WellnessVista" className='w-full h-96 md:h-screen lg:h-screen object-cover' />
            <div className='absolute inset-0 flex items-center mx-30'>
                <div className=' text-white'>
                    <h2 className=' md:text-5xl mb-4 tracking-tighter font-bold'>Empowering Health Choices for a <br /> Vibrant Life...</h2>

                    <p className='text-sm  md:text-lg mb-6'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia repudiandae molestias earum unde, ullam quis enim, <br /> at ipsam suscipit fugiat obcaecati dolores aliquid dolor assumenda voluptates necessitatibus eaque perspiciatis? Neque.</p>
                </div>
            </div>
        </section>
    )
}

export default Hero
