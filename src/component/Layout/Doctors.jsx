import React from 'react'
import { useEffect, useRef, useState } from "react"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"
import { Link } from "react-router-dom"
import a from "../../assets/1.jpg"

const Doctors = () => {
    const scrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(false);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const newArrivals = [
        {
            _id: '1',
            name: "Dr. Ishan Pandey",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=1" ,
                    altText: "Dr. Ishan Pandey",
                }
            ],
        },
        {
            _id: '2',
            name: "Dr. Toshima Karki",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=2",
                    altText: "Dr. Toshima Karki",
                }
            ],
        },
        {
            _id: '3',
            name: "Dr. Amarkant Chaudhary",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=3",
                    altText: "Dr. Amarkant Chaudhary",
                }
            ],
        },
        {
            _id: '4',
            name: "Dr. Arjun Shrestha",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=4",
                    altText: "Dr. Arjun Shrestha",
                }
            ],
        },
        {
            _id: '5',
            name: "Dr. Bidya Sagar Lekhi",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=5",
                    altText: "Dr. Bidya Sagar Lekhi",
                }
            ],
        },
        {
            _id: '6',
            name: "Dr. Mahesh Devkota",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=6",
                    altText: "Dr. Mahesh Devkota",
                }
            ],
        },
        {
            _id: '7',
            name: "Dr. Sushil Shrestha",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=7",
                    altText: "Dr. Sushil Shrestha",
                }
            ],
        },
        {
            _id: '8',
            name: "Dr. Premkant Chaudhary",
            image: [
                {
                    url: "https://picsum.photos/500/500?random=8",
                    altText: "Dr. Premkant Chaudhary",
                }
            ],
        },
    ]

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - scrollRef.current.offsetLeft); 
        setScrollLeft(scrollRef.current.scrollLeft)
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return; 
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = x - startX;
        scrollRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUpOrLeave = () => {
        setIsDragging(false);
    };

    const scroll = (direction) => {
        const scrollAmount = direction == "left" ? -300 : 300;
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }

    // Update Scroll Button
    const updateScrollButton = () => {
        const container = scrollRef.current;

        if (container) {
            const leftScroll = container.scrollLeft;
            const rightScrollable = container.scrollWidth > leftScroll + container.clientWidth;

            setCanScrollLeft(leftScroll > 0);
            setCanScrollRight(rightScrollable);
        };
    };

    useEffect(() => {
        const container = scrollRef.current;

        if (container) {
            container.addEventListener("scroll", updateScrollButton);
            updateScrollButton();
            return () => container.removeEventListener("scroll", updateScrollButton);
        }
    }, [])




    return (
        <div className='flex flex-col justify-center lg:px-32 px-5 pt-50'>
            <div className=" flex flex-col items-center justify-between mb-10 lg:mb-0">
                <div>
                    <h1 className=' text-4xl font-semibold text-center lg:text-center'>Our Doctors</h1>
                    <p className=' mt-2 text-center lg:text-center'>orem ipsum dolor sit, amet consectetur adipisicing elit. Natus, quidem.</p>
                </div>
                <div className="flex gap-5 mt-4 lg:mt-4">
                    <button onClick={() => scroll("left")} disabled={!canScrollLeft} className={`p-2 rounded border ${canScrollLeft ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" height="25" width="25" xmlns="http://www.w3.org/2000/svg"><path d="M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"></path></svg>
                    </button>

                    <button onClick={() => scroll("right")} className={`p-2 rounded border ${canScrollRight ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" height="25" width="25" xmlns="http://www.w3.org/2000/svg"><path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"></path></svg>
                    </button>
                </div>
            </div>
            
            <div ref={scrollRef} className={`container mx-auto overflow-x-scroll flex space-x-6 relative ${isDragging ? "cursor-grabbing" : "cursor-grab"}`} 
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            >
                {newArrivals.map((product) => (
                    <div key={product._id} className="min-w-full sm:min-w-[50%] lg:min-w-[30%] relative ">
                        <img src={product.image[0]?.url} alt={product.image[0]?.altText || product.name} className="w-full h-125 object-cover rounded-lg"
                        draggable="false" />

                        <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md text-white p-4 rounded-b-lg">
                            <Link to={`/product/${product._id}`} className="block">
                                <h4 className="font-medium">{product.name}</h4>
                                <p className="mr-1">{product.price}</p>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Doctors
