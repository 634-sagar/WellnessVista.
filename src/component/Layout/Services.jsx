import React from 'react'

const Services = () => {
    return (
        <div className='flex flex-col justify-center lg:px-32 px-5 pt-10 lg:pt-16'>
            <div className=" flex flex-col items-center justify-between">
                <div className="">
                    <h1 className=' text-4xl font-semibold text-center lg:text-center'>Our Services</h1>
                    <p className=' mt-2 text-center lg:text-center'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus, quidem.</p>
                </div>
            </div>
            <div className=" flex flex-col lg:flex-row gap-5 pt-14">
                <div className=" flex flex-col items-center text-center gap-2 w-full lg:w-1/3 p-5 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] rounded-lg cursor-pointer lg:hover:-translate-y-6 transition duration-300 ease-in-out">
                    <div className=" bg-[#d5f2ec] p-3 rounded-full transition-colors duration-300 ease-in-out group-hover:bg-[#ade9dc]">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class=" text-backgroundColor" height="35" width="35" xmlns="http://www.w3.org/2000/svg"><path d="M13.1962 2.26791L16.4462 7.89708C16.7223 8.37537 16.5584 8.98696 16.0801 9.2631L14.7806 10.0122L15.7811 11.7452L14.049 12.7452L13.0485 11.0122L11.75 11.7631C11.2717 12.0392 10.6601 11.8754 10.384 11.3971L8.5462 8.2146C6.49383 8.8373 5 10.7442 5 13C5 13.6253 5.1148 14.2238 5.32447 14.7756C6.0992 14.284 7.01643 14 8 14C9.68408 14 11.1737 14.8326 12.0797 16.1086L19.7681 11.6704L20.7681 13.4024L12.8898 17.9509C12.962 18.2892 13 18.6401 13 19C13 19.3427 12.9655 19.6773 12.8999 20.0006L21 20V22L4.00054 22.0012C3.3723 21.1653 3 20.1261 3 19C3 17.9927 3.29782 17.0551 3.81021 16.2702C3.29276 15.2948 3 14.1816 3 13C3 10.0047 4.88131 7.44875 7.52677 6.44942L7.13397 5.76791C6.58169 4.81133 6.90944 3.58815 7.86603 3.03586L10.4641 1.53586C11.4207 0.983577 12.6439 1.31133 13.1962 2.26791ZM8 16C6.34315 16 5 17.3431 5 19C5 19.3506 5.06014 19.6871 5.17067 19.9999H10.8293C10.9399 19.6871 11 19.3506 11 19C11 17.3431 9.65685 16 8 16ZM11.4641 3.26791L8.86602 4.76791L11.616 9.53105L14.2141 8.03105L11.4641 3.26791Z"></path></svg>
                    </div>
                    <h1 className=' font-semibold text-lg'>Lab Test</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt praesentium asperiores unde veniam, perspiciatis neque!</p>
                    <h3 className=' text-backgroundColor cursor-pointer hover:text-[#ade9dc] transition duration-300 ease-in-out'>Learn More</h3>
                </div>

                <div className=" flex flex-col items-center text-center gap-2 w-full lg:w-1/3 p-5 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] rounded-lg cursor-pointer lg:hover:-translate-y-6 transition duration-300 ease-in-out">
                    <div className=" bg-[#d5f2ec] p-3 rounded-full transition-colors duration-300 ease-in-out group-hover:bg-[#ade9dc]">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class=" text-backgroundColor" height="35" width="35" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M10.5 13H8v-3h2.5V7.5h3V10H16v3h-2.5v2.5h-3V13zM12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"></path></svg>
                    </div>
                    <h1 className=' font-semibold text-lg'>Health Check</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt praesentium asperiores unde veniam, perspiciatis neque!</p>
                    <h3 className=' text-backgroundColor cursor-pointer hover:text-[#ade9dc] transition duration-300 ease-in-out'>Learn More</h3>
                </div>


                <div className=" flex flex-col items-center text-center gap-2 w-full lg:w-1/3 p-5 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] rounded-lg cursor-pointer lg:hover:-translate-y-6 transition duration-300 ease-in-out">
                    <div className=" bg-[#d5f2ec] p-3 rounded-full transition-colors duration-300 ease-in-out group-hover:bg-[#ade9dc]">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" class=" text-backgroundColor" height="35" width="35" xmlns="http://www.w3.org/2000/svg"><path d="M320.2 243.8l-49.7 99.4c-6 12.1-23.4 11.7-28.9-.6l-56.9-126.3-30 71.7H60.6l182.5 186.5c7.1 7.3 18.6 7.3 25.7 0L451.4 288H342.3l-22.1-44.2zM473.7 73.9l-2.4-2.5c-51.5-52.6-135.8-52.6-187.4 0L256 100l-27.9-28.5c-51.5-52.7-135.9-52.7-187.4 0l-2.4 2.4C-10.4 123.7-12.5 203 31 256h102.4l35.9-86.2c5.4-12.9 23.6-13.2 29.4-.4l58.2 129.3 49-97.9c5.9-11.8 22.7-11.8 28.6 0l27.6 55.2H481c43.5-53 41.4-132.3-7.3-182.1z"></path></svg>
                    </div>
                    <h1 className=' font-semibold text-lg'>Heart Health</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt praesentium asperiores unde veniam, perspiciatis neque!</p>
                    <h3 className=' text-backgroundColor cursor-pointer hover:text-[#ade9dc] transition duration-300 ease-in-out'>Learn More</h3>
                </div>
            </div>
        </div>
    )
}

export default Services
