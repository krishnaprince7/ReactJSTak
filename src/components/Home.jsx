import React from 'react'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import { MdLocationOn, MdDateRange } from 'react-icons/md'
import { IoTimeOutline } from 'react-icons/io5'
import { HiArrowRight } from 'react-icons/hi'
import Faq from './Faq'
import OurClints from './OurClints'

const Home = () => {
  return (
    <div className='min-h-screen bg-gray-50'>
      
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8'>
        <div className='grid grid-cols-1 lg:grid-cols-[35%_65%] gap-6 lg:gap-12'>
 
        
          <div>
           <div className='bg-white rounded-xl shadow-md p-4 sm:p-6 lg:p-8'>
  <h1 className='text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-gray-900'>
    Let the Journey Begin
  </h1>


  <div className='flex flex-wrap gap-3 sm:gap-5 mb-4 sm:mb-6'>
    <label className='flex items-center gap-2 cursor-pointer'>
      <input type='radio' name='tripType' className='w-4 h-4 accent-black' />
      <span className='text-xs sm:text-sm'>One way</span>
    </label>
    <label className='flex items-center gap-2 cursor-pointer'>
      <input type='radio' name='tripType' className='w-4 h-4 accent-black' />
      <span className='text-xs sm:text-sm'>Outstation</span>
    </label>
    <label className='flex items-center gap-2 cursor-pointer'>
      <input type='radio' name='tripType' className='w-4 h-4 accent-black' defaultChecked />
      <span className='text-xs sm:text-sm'>Roundtrip</span>
    </label>
  </div>

 
  <div className='mb-4 sm:mb-6 relative'>
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
  
      <div>
        <label className='text-xs font-semibold mb-2 block text-gray-700'>Pick up</label>
        <div className='flex items-center gap-2 border-b border-gray-300 pb-2'>
          <MdLocationOn className='text-lg text-gray-700' />
          <input
            type='text'
            className='flex-1 outline-none text-gray-700 text-sm bg-transparent'
            defaultValue='Chandigarh'
          />
        </div>
      </div>

 
      <div>
        <label className='text-xs font-semibold mb-2 block text-gray-700'>Drop</label>
        <div className='flex items-center gap-2 border-b border-gray-300 pb-2'>
          <MdLocationOn className='text-lg text-gray-700' />
          <input
            type='text'
            className='flex-1 outline-none text-gray-700 text-sm bg-transparent'
            defaultValue='New Delhi'
          />
        </div>
      </div>
    </div>

    <div className='hidden sm:block absolute left-1/2 sm:left-[4.3cm] top-8 -translate-x-1/2 z-10'>
      <button className='bg-gray-900 text-yellow-400 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-800 transition shadow-lg'>
        <span className='text-lg'>⇄</span>
      </button>
    </div>
  </div>


  <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6 mt-4 sm:mt-8'>
    <div className='space-y-4'>
  
      <div>
        <label className='text-xs font-semibold mb-2 block text-gray-700'>Pickup Date</label>
        <div className='flex items-center gap-2 border-b border-gray-300 pb-2'>
          <MdDateRange className='text-base text-gray-700' />
          <input
            type='text'
            defaultValue='11 Feb 2023'
            className='flex-1 outline-none text-gray-700 text-sm bg-transparent'
          />
        </div>
      </div>


      <div>
        <label className='text-xs font-semibold mb-2 block text-gray-700'>Pickup Time</label>
        <div className='flex items-center gap-2 border-b border-gray-300 pb-2'>
          <IoTimeOutline className='text-base text-gray-700' />
          <input
            type='text'
            defaultValue='18:30 PM'
            className='flex-1 outline-none text-gray-700 text-sm bg-transparent'
          />
        </div>
      </div>
    </div>


    <div>
      <label className='text-xs font-semibold mb-2 block text-gray-700'>Return Date</label>
      <div className='flex items-center gap-2 border-b border-gray-300 pb-2'>
        <MdDateRange className='text-base text-gray-700' />
        <input
          type='text'
          placeholder='dd-mm-yyyy'
          className='flex-1 outline-none text-sm text-gray-500 bg-transparent'
        />
      </div>
    </div>
  </div>


  <button className='w-full bg-yellow-400 text-black font-bold py-3 rounded-lg hover:bg-yellow-500 transition flex items-center justify-center gap-2 text-sm shadow-md'>
    Search Cab <HiArrowRight className='text-lg' />
  </button>
</div>

          </div>

          <div className='space-y-6 sm:space-y-8'>
            
         
            <div> 
              <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3'> 
                <h2 className='text-xl sm:text-2xl font-bold text-gray-900'>Popular Discounts For You</h2>
                <div className='flex items-center gap-4'>
                  <span className='text-sm font-semibold cursor-pointer hover:text-gray-700 transition'>View All</span>
                  <div className='flex gap-2'>
                    <button className='w-8 h-8 border-2 border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition'>
                      <IoIosArrowBack className='text-base' />
                    </button>
                    <button className='w-8 h-8 border-2 border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition'>
                      <IoIosArrowForward className='text-base' />
                    </button>
                  </div>
                </div>
              </div>

              <div className='flex flex-col md:flex-row gap-4 sm:gap-5'>
           
                <div className="flex-[2] border-2 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                  <div className="relative bg-[#FFFFFF] h-40 sm:h-48 p-4 sm:p-6 overflow-hidden">
                    <img
                      src="/images/image2.png"
                      alt="Taxi Discount"
                      className="absolute right-[-40px] bottom-[-90px] w-[300px] sm:w-[400px] h-[200px] sm:h-[250px] object-contain scale-150 z-0 opacity-90 mt-10"
                    />
                    <div className="relative z-10">
                      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 leading-tight">
                        Save Upto ₹150
                      </h3>
                      <p className="text-sm sm:text-base text-gray-800 font-medium">On Outstation Cab</p>
                    </div>
                  </div>
                  
                  <div className="bg-[#1e3a8a] text-white p-3 sm:p-4 flex justify-between mt-2 items-center">
                    <div>
                      <p className="text-xs mb-0.5 font-semibold">Avail Instant Discount</p>
                      <p className="text-[10px] text-blue-300 uppercase tracking-wide">CODE</p>
                    </div>
                    <button className="bg-white text-[#1e3a8a] px-4 sm:px-6 py-2 rounded-md text-sm font-bold flex items-center gap-2 hover:bg-gray-50 transition">
                      FSCODE
                      <HiArrowRight className="text-lg" />
                    </button>
                  </div>
                </div>

          
                <div className='flex-[1] bg-gradient-to-br from-purple-600 via-purple-500 to-purple-600 rounded-2xl p-4 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all'>
                  <div className='flex flex-col items-center mb-4'>
                    <h1 className='text-white text-base sm:text-lg font-semibold mb-2'>Save Upto</h1>
                    <div className='w-full h-20 sm:h-24 rounded-xl flex items-center justify-center overflow-hidden'>
                      <img 
                        src='/images/image3.png' 
                        alt='Yellow Taxi' 
                        className='w-24 sm:w-28 h-24 sm:h-28 object-contain scale-[2] rounded-md mt-8 sm:mt-10'
                      />
                    </div>
                  </div>

                  <div className='text-center text-white'>
                    <p className='text-xs mb-0.5 font-semibold'>Avail Instant Discount</p>
                    <p className='text-[10px] mb-2 uppercase tracking-wide opacity-90'>CODE</p>
                    <div className='bg-white text-purple-700 px-4 sm:px-6 py-2 rounded-lg inline-block'>
                      <p className='text-sm font-bold tracking-wide'>FSCODE</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

         
          <div>
 
  <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
    <h2 className='text-xl sm:text-2xl font-bold'>Popular Cities</h2>
    <div className='flex items-center gap-4'>
      <span className='text-sm font-medium cursor-pointer hover:text-gray-600'>View All</span>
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

  
  <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
    {[
      { name: 'Agra', image: '/images/image4.png' },
      { name: 'Jaipur', image: '/images/image5.png' },
      { name: 'Jodhpur', image: '/images/image6.png' },
      { name: 'Amritsar', image: '/images/image7.png' }
    ].map((city, index) => (
      <div
        key={index}
        className='rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer bg-white'
      >
       
        <div className='h-36 sm:h-44 overflow-hidden'>
          <img
            src={city.image}
            alt={city.name}
            className='w-full h-full object-cover transition-transform duration-300 hover:scale-105'
          />
        </div>

      
        <div className='bg-yellow-400 py-3 text-center'>
          <p className='font-semibold text-sm text-black'>
            Book Cab From {city.name}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>


         
            <div>
              <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
                <h2 className='text-xl sm:text-2xl font-bold'>Popular Routes</h2>
                <div className='flex items-center gap-4'>
                  <span className='text-sm font-medium cursor-pointer hover:text-gray-600'>View All</span>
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

              <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4'>
                {[
                  { from: 'Amritsar', landmark: 'Golden Temple', image: '/images/image8.png' },
                  { from: 'New Delhi', landmark: 'India Gate', image: '/images/image9.png' },
                  { from: 'Ahmedabad', landmark: 'Sabarmati', image: '/images/image12.png' },
                  { from: 'Amritsar', landmark: 'Golden Temple', image: '/images/image11.png' }
                ].map((route, index) => (
                  <div key={index} className='rounded-xl overflow-hidden shadow-md cursor-pointer hover:shadow-xl transition'>
                    <div className='relative h-28 sm:h-36 overflow-hidden'>
                      <img 
                        src={route.image}
                        alt={route.landmark}
                        className='w-full h-full object-cover'
                      />
                    </div>
                    <div className='bg-yellow-400 p-2 sm:p-2.5'>
                      <p className='font-semibold text-xs'>Oneway Trip</p>
                      <p className='text-xs'>From {route.from}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          
            <div className="bg-[#DFFFE5] rounded-2xl p-4 sm:p-6 lg:p-8 relative overflow-hidden"> 
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="max-w-md text-center lg:text-left">
                  <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-1">
                    Partner with us and get
                  </h2>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4">your cabs listed today.</h2>
                  <p className="text-sm text-gray-700 mb-1">
                    Be part of compelling sales channel with a
                  </p>
                  <p className="text-sm text-gray-700 mb-6">nationwide reach.</p>
                  <button className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 transition">
                    Connect with Us
                  </button>
                </div>

                <div className="relative flex gap-4 lg:gap-0">
                  <div className="lg:absolute lg:right-40 lg:-top-4  w-48 sm:w-56 lg:w-64 h-32 sm:h-36 lg:h-40  flex items-center justify-center  transform hover:scale-105 transition-transform">
                    <img
                      src="/images/image14-removebg-preview.png"
                      alt="Taxi Car 1"
                      className="w-full h-full object-contain p-4"
                    />
                  </div>

                  <div className="relative  w-48 sm:w-56 lg:w-64 h-32 sm:h-36 lg:h-40 rounded-xl flex items-center justify-center git init
 transform hover:scale-105 transition-transform z-10">
                    <img
                      src="/images/image15.png"
                      alt="Taxi Car 2"
                      className="w-full h-full object-contain p-4"
                    />
                  </div>
                </div>
              </div>
            </div>

      
            <div>
              <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3'>
                <h2 className='text-xl sm:text-2xl font-bold'>Our Fleet</h2>
                <div className='flex items-center gap-4'>
                  <span className='text-sm font-medium cursor-pointer hover:text-gray-600'>View All</span>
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

              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5'>
                {[
                  { name: 'Dzire, Etios, or Equivalent', seats: '4 Seater', petrol: 'Petrol', luggage: '1 Luggage', rate: '₹9', total: '₹5,257', image: '/images/image15.png' },
                  { name: 'Toyota Innova Crysta Only', seats: '6 Seater', petrol: 'Petrol', luggage: '1 Luggage', rate: '₹12', total: '₹8,257', image: '/images/image15.png' },
                  { name: 'Indica', seats: '6 Seater', petrol: 'Petrol', luggage: '1 Luggage', rate: '₹10', total: '₹6,500', image: '/images/image15.png' }
                ].map((car, index) => (
                  <div key={index} className='border-2 border-yellow-400 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition'>
                    <div className='bg-white p-4 sm:p-6 h-40 sm:h-48 flex items-center justify-center'>
                      <img 
                        src={car.image} 
                        alt={car.name} 
                        className='w-full h-full object-contain scale-110'
                      />
                    </div>

                    <div className='bg-white p-3 sm:p-4 border-t-2 border-gray-100'>
                      <h3 className='font-bold text-sm mb-3'>{car.name}</h3>
                      <div className='flex items-center gap-2 sm:gap-3 text-xs text-gray-600 mb-4 flex-wrap'>
                        <span>👤 {car.seats}</span>
                        <span>⛽ {car.petrol}</span>
                        <span>🧳 {car.luggage}</span>
                      </div>
                      <div className='flex justify-between items-end'>
                        <div>
                          <p className='text-xs text-gray-500 mb-1'>Rate per KM: {car.rate}</p>
                          <p className='text-lg sm:text-xl font-bold text-gray-900'>{car.total}</p>
                        </div>
                        <button className='bg-gray-900 text-white px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold hover:bg-gray-800 transition'>
                          Book Cab
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Faq/>
            <OurClints/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
