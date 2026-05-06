import React from 'react'
import { Link } from 'react-router-dom'
import { HiBars3BottomRight } from "react-icons/hi2";
import { useState } from 'react';
import { IoMdClose } from 'react-icons/io';


const Navbar = () => {
    const [navDrawerOpen, setNavDrawerOpen] = useState(false);

    const toggleNavDrawer = () => {
        setNavDrawerOpen(!navDrawerOpen);
    }

    return (
        <>
            <nav className='bg-[#36AE9A] text-white fixed top-0 right-0 left-0 z-50'>
                <div className='container mx-auto flex items-center justify-between py-6 px-6'>
                    {/* Left - Logo */}
                    <>
                        <Link to="/" className='text-2xl font-medium'>
                            WellnessVista
                        </Link>
                        {/* Center - Navigation Links */}
                        <div className="hidden md:flex space-x-6">
                            <Link to="#" className="text-white hover:text-[#ffc000] text-lg font-medium ">
                                Home
                            </Link>
                            <Link to="#" className="text-white hover:text-[#ffc000] text-lg font-medium ">
                                About Us
                            </Link>
                            <Link to="#" className="text-white hover:text-[#ffc000] text-lg font-medium ">
                                Services
                            </Link>
                            <Link to="#" className="text-white hover:text-[#ffc000] text-lg font-medium ">
                                Doctors
                            </Link>
                            <Link to="#" className="text-white hover:text-[#ffc000] text-lg font-medium ">
                                Blogs
                            </Link>
                        </div>
                        {/* Right - Button */}
                        <button className="space-x-4 text-lg bg-[#DD8036] rounded-lg px-6 py-2 cursor-pointer hover:bg-[#a3dd36]">
                            Contacts
                        </button>

                        <button onClick={toggleNavDrawer} className='md:hidden'>
                            <HiBars3BottomRight className='h-8 w-8' />
                        </button>
                    </>
                </div>
            </nav>
            {/* Mobile Navigation */}
            <div className={`fixed flex top-0 left-0 w-4/5 sm:w-1/2 md:w-1/4 h-full bg-[#36AE9A] shadow-lg transform transition-transform duration-300 z-50 ${navDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4 flex justify-end">
                    <button onClick={toggleNavDrawer}>
                        <IoMdClose className='h-8 w-8' />
                    </button>
                </div>
                <div className='p-4'>
                    <h2 className='text-xl font-semibold mb-4'>Menu</h2>
                    <nav className='space-y-4'>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-white hover:text-black'>
                            Home
                        </Link>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-white hover:text-black'>
                            About Us
                        </Link>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-white hover:text-black'>
                            Services
                        </Link>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-white hover:text-black'>
                            Doctors
                        </Link>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-white hover:text-black'>
                            Blogs
                        </Link>
                    </nav>
                </div>
            </div>
        </>
    )
}

export default Navbar
