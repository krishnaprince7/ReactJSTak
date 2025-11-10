import React from 'react'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import { FaPlay, FaCalendarAlt } from 'react-icons/fa'

const OurClients = () => {
  return (
    <div className='space-y-12'>
      

      <div>
        <div className='flex justify-between items-center mb-6 sm:grid-4 '>
          <h2 className='text-3xl font-bold'>Our Clients</h2>
          <div className='flex items-center gap-4'>
            <span className='text-sm font-semibold cursor-pointer hover:text-gray-600'>View All</span>
            <div className='flex gap-2'>
              <button className='w-8 h-8 border-2 border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50'>
                <IoIosArrowBack className='text-sm' />
              </button>
              <button className='w-8 h-8 border-2 border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50'>
                <IoIosArrowForward className='text-sm' />
              </button>
            </div>
          </div>
        </div>

 <div className='grid sm:grid-cols-4 grid-cols-2  gap-6 w-full '>
  {[
    { name: 'Tata', logo: '/images/Hcl.png' },
    { name: 'Wipro', logo: '/images/wipro.png' },
    { name: 'HCL', logo: '/images/Tata.png' },
    { name: 'IBM', logo: '/images/IBM.png' }
  ].map((client, index) => (
    <div 
      key={index} 
      className='rounded-xl shadow-md hover:shadow-xl transition-all h-40 flex items-center justify-center'
    >
      <img 
        src={client.logo} 
        alt={client.name} 
        className='w-[100%] h-[100%] rounded-md'
      />
    </div>
  ))}
</div>


      </div>


      <div>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-3xl font-bold'>Popular Blogs</h2>
          <div className='flex items-center gap-4'>
            <span className='text-sm font-semibold cursor-pointer hover:text-gray-600'>View All</span>
            <div className='flex gap-2'>
              <button className='w-8 h-8 border-2 border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50'>
                <IoIosArrowBack className='text-sm' />
              </button>
              <button className='w-8 h-8 border-2 border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50'>
                <IoIosArrowForward className='text-sm' />
              </button>
            </div>
          </div>
        </div>

        <div className='grid sm:grid-cols-3 grid-cols-1  gap-6'>
          {[
            { title: 'Lorem ipsum dolor sit amet', date: '02/02/2023', image: '/images/Blog1.png' },
            { title: 'Lorem ipsum dolor sit amet', date: '02/02/2023', image: '/images/Blog2.png' },
            { title: 'Lorem ipsum dolor sit amet', date: '02/02/2023', image: '/images/blog3.png' }
          ].map((blog, index) => (
            <div 
              key={index} 
              className='rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer'
            >
              <div className='relative h-56'>
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='bg-yellow-400 p-4'>
                <h3 className='font-bold text-sm mb-2'>{blog.title}</h3>
                <div className='flex items-center gap-2 text-xs'>
                  <FaCalendarAlt className='text-gray-700' />
                  <span className='text-gray-700'>{blog.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

  
      <div>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-3xl font-bold'>Popular Videos</h2>
          <div className='flex items-center  gap-4'>
            <span className='text-sm font-semibold cursor-pointer hover:text-gray-600'>View All</span>
            <div className='flex gap-2'>
              <button className='w-8 h-8 border-2 border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50'>
                <IoIosArrowBack className='text-sm' />
              </button>
              <button className='w-8 h-8 border-2 border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50'>
                <IoIosArrowForward className='text-sm' />
              </button>
            </div>
          </div>
        </div>

        <div className='grid sm:grid-cols-3 grid-cols-1 gap-6'>
          {[
            { thumbnail: '/images/bloag4.png', title: 'Video 1' },
            { thumbnail: '/images/blog5.png', title: 'Video 2' },
            { thumbnail: '/images/blog6.png', title: 'Video 3' }
          ].map((video, index) => (
            <div 
              key={index} 
              className='relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group h-56'
            >
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className='w-full h-full object-cover'
              />
        
              <div className='absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center group-hover:bg-opacity-40 transition-all'>
                <div className='bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-all shadow-lg'>
                  <FaPlay className='text-2xl text-white ml-1' />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

  

    </div>
  )
}

export default OurClients
