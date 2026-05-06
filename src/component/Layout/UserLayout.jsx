import React from 'react'
import Navbar from '../Common/Navbar'
import Footer from '../Common/Footer'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
    return (
        <>
            {/* Header */}
            <Navbar />
            {/* Main Content */}
            <main>
                <Outlet />
            </main>
            {/* Footer */}
            <Footer />

        </>
    )
}

export default UserLayout
