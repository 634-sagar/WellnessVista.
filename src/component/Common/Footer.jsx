import React from 'react'
import { Link } from 'react-router-dom'
import { TbBrandMeta } from 'react-icons/tb'
import { IoLogoInstagram } from 'react-icons/io5'
import { RiTwitterXLine } from 'react-icons/ri'
import { FiPhoneCall } from 'react-icons/fi'

const Footer = () => {
    return (
        <footer className='border-t py-14 bg-[#36AE9A] text-white rounded-2xl'>
            <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0'>
                <div>
                    <h3 className='text-lg mb-4'>WellnessVista</h3>
                    <p className=' mb-4'>Our team of dedicated doctors, each specializing in unique fields such as orthopedics, cardiology, pediatrics, neurology, dermatology, and more.</p>

                </div>

                {/* About Us Links */}
                <div>
                    <h3 className='text-lg mb-4'>About Us</h3>
                    <ul className='space-y-2'>
                        <li>
                            <Link to="#" className='hover:text-[#ffc000] transition-colors'>About</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-[#ffc000] transition-colors'>Services</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-[#ffc000] transition-colors'>Doctors</Link>
                        </li>
                    </ul>
                </div>

                {/* Services Links */}
                <div>
                    <h3 className='text-lg text-white mb-4'>Services</h3>
                    <ul className='space-y-2 text-white'>
                        <li>
                            <Link to="#" className='hover:text-[#ffc000] transition-colors'>Lab Test</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-[#ffc000] transition-colors'>Health Check</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-[#ffc000] transition-colors'>Heart Health</Link>
                        </li>
                    </ul>
                </div>

                {/* Contact Us */}
                <div>
                    <h3 className='text-lg text-white mb-4'>Follow Us</h3>
                    <div className='flex items-center space-x-4 mb-6'>
                        <a href="https://www.facebook.com" target='_blank' rel="noopener noreferrer" className='hover:text-gray-500'>
                            <TbBrandMeta className='h-5 w-5' />
                        </a>
                        <a href="https://www.instagram.com" target='_blank' rel="noopener noreferrer" className='hover:text-gray-500'>
                            <IoLogoInstagram className='h-5 w-5' />
                        </a>
                        <a href="https://x.com" target='_blank' rel="noopener noreferrer" className='hover:text-gray-500'>
                            <RiTwitterXLine className='h-4 w-4' />
                        </a>
                    </div>
                    <p>Call Us</p>
                    <p> <FiPhoneCall className='inline-block mr-2' /> +977 9804702922</p>
                </div>
            </div>
            <div className='container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6'>
                <p className='text-white text-sm tracking-tighter text-center'>
                    &copy; {new Date().getFullYear()} CompileTob. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer
