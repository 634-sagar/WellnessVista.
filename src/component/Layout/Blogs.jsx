import React from 'react'
import blog1 from "../../assets/Blog-1.jpg"

const Blogs = () => {
  return (
    <div className='flex flex-col justify-center lg:px-32 px-5 pt-24'>
      <div className="flex flex-col items-center justify-between">
        <div>
          <h1 className='text-4xl font-semibold text-center lg:text-center'>Latest Post</h1>
          <p className='mt-2 text-center lg:text-right'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus, quidem.</p>
        </div>
      </div>
      <div className="my-8">
        <div className="flex flex-wrap justify-center gap-5">
          {/* card 1 */}
          <div className="w-full lg:w-1/4 p-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] space-y-2 rounded-lg cursor-pointer hover:scale-105 transition duration-300 ease-in-out">
            <img className=' h-64 md:h-96 lg:h-40 w-full rounded-lg' src={blog1} alt="" />
            <h2 className='text-lg text-center font-semibold'>Unraveling the Mysteries of Sleep</h2>
            <p className='text-center text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, repellendus suscipit. Rerum consequatur magni expedita.</p>
          </div>
          {/* Card 2 */}
          <div className=" w-full lg:w-1/4 p-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] space-y-2 rounded-lg cursor-pointer hover:scale-105 transition duration-300 ease-in-out">
          <img className=' h-64 md:h-96 lg:h-40 w-full rounded-lg' src={blog1} alt="" />
            <h2 className='text-lg text-center font-semibold'>Unraveling the Mysteries of Sleep</h2>
            <p className='text-center text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, repellendus suscipit. Rerum consequatur magni expedita.</p>
          </div>
          {/* Card 3 */}
          <div className=" w-full lg:w-1/4 p-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] space-y-2 rounded-lg cursor-pointer hover:scale-105 transition duration-300 ease-in-out">
          <img className=' h-64 md:h-96 lg:h-40 w-full rounded-lg' src={blog1} alt="" />
            <h2 className='text-lg text-center font-semibold'>Unraveling the Mysteries of Sleep</h2>
            <p className='text-center text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, repellendus suscipit. Rerum consequatur magni expedita.</p>
          </div>
          {/* Card 4 */}
          <div className=" w-full lg:w-1/4 p-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] space-y-2 rounded-lg cursor-pointer hover:scale-105 transition duration-300 ease-in-out">
          <img className=' h-64 md:h-96 lg:h-40 w-full rounded-lg' src={blog1} alt="" />
            <h2 className='text-lg text-center font-semibold'>Unraveling the Mysteries of Sleep</h2>
            <p className='text-center text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, repellendus suscipit. Rerum consequatur magni expedita.</p>
          </div>
          {/* Card 5 */}
          <div className=" w-full lg:w-1/4 p-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] space-y-2 rounded-lg cursor-pointer hover:scale-105 transition duration-300 ease-in-out">
          <img className=' h-64 md:h-96 lg:h-40 w-full rounded-lg' src={blog1} alt="" />
            <h2 className='text-lg text-center font-semibold'>Unraveling the Mysteries of Sleep</h2>
            <p className='text-center text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, repellendus suscipit. Rerum consequatur magni expedita.</p>
          </div>
          {/* Card 6 */}
          <div className=" w-full lg:w-1/4 p-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] space-y-2 rounded-lg cursor-pointer hover:scale-105 transition duration-300 ease-in-out">
          <img className=' h-64 md:h-96 lg:h-40 w-full rounded-lg' src={blog1} alt="" />
            <h2 className='text-lg text-center font-semibold'>Unraveling the Mysteries of Sleep</h2>
            <p className='text-center text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, repellendus suscipit. Rerum consequatur magni expedita.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blogs
