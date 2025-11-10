import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaEnvelope, FaPhone } from 'react-icons/fa'

const Footer = () => {
  return (
    <div>

      <div className='bg-yellow-400 py-6 sm:py-8'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10'>
          <h3 className='text-base sm:text-lg font-bold mb-3 sm:mb-4'>
            <div className="text-center space-y-2">
              <p className="font-normal text-gray-800 text-sm sm:text-base">
                <span className='font-bold'>Popular Cities : </span>Agra | Aligarh | Ayodhya | Azamgarh | Bareily | Chitrakoot | Delhi | Faridabad | Ghaziabad | Gorakhpur | Gurugram | Jhansi | Kanpur
              </p>
              <p className="font-normal text-gray-800 text-sm sm:text-base">
                Kushinagar | Lucknow | Mathura | Meerut | Moradabad | Munipur | Noida | Prayagraj | Varanasi
              </p>
            </div>
          </h3>
          <div className='flex justify-center mt-4'>
            <button className='bg-white text-black font-bold px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-100 transition-all shadow-md text-xs sm:text-sm'>
              View More +
            </button>
          </div>
        </div>
      </div>

      <div className='bg-yellow-400 py-6 sm:py-8'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10'>
          <h3 className='text-base sm:text-lg font-bold mb-3 sm:mb-4'>Popular Outstation Routes :</h3>
          
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 sm:gap-x-8 gap-y-2 text-xs sm:text-sm'>
            <p className='hover:underline cursor-pointer'>Lucknow to Delhi</p>
            <p className='hover:underline cursor-pointer'>Delhi to Manali</p>
            <p className='hover:underline cursor-pointer'>Lucknow to Varanasi</p>
            <p className='hover:underline cursor-pointer'>Manali to Delhi</p>
            <p className='hover:underline cursor-pointer'>Delhi to Manali</p>
            
            <p className='hover:underline cursor-pointer'>Lucknow to Agra</p>
            <p className='hover:underline cursor-pointer'>Delhi to Chandigarh</p>
            <p className='hover:underline cursor-pointer'>Varanasi to Delhi</p>
            <p className='hover:underline cursor-pointer'>Delhi to Amritsar</p>
            <p className='hover:underline cursor-pointer'>Delhi to Chandigarh</p>
            
            <p className='hover:underline cursor-pointer'>Delhi to Meerut</p>
            <p className='hover:underline cursor-pointer'>Chandigarh to Delhi</p>
            <p className='hover:underline cursor-pointer'>Noida to Delhi</p>
            <p className='hover:underline cursor-pointer'>Amritsar to Delhi</p>
            <p className='hover:underline cursor-pointer'>Chandigarh to Delhi</p>
            
            <p className='hover:underline cursor-pointer'>Delhi to Mathura</p>
            <p className='hover:underline cursor-pointer'>Agra to Lucknow</p>
            <p className='hover:underline cursor-pointer'>Mathura to Lucknow</p>
            <p className='hover:underline cursor-pointer'>Mathura to Lucknow</p>
            <p className='hover:underline cursor-pointer'>Agra to Lucknow</p>
            
            <p className='hover:underline cursor-pointer'>Delhi to Agra</p>
            <p className='hover:underline cursor-pointer'>Lucknow to Noida</p>
            <p className='hover:underline cursor-pointer'>Delhi to Ahmedabad</p>
            <p className='hover:underline cursor-pointer'>Delhi to Ahmedabad</p>
            <p className='hover:underline cursor-pointer'>Lucknow to Noida</p>
          </div>
          
          <div className='flex justify-center mt-4 sm:mt-6'>
            <button className='bg-white text-black font-bold px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-100 transition-all shadow-md text-xs sm:text-sm'>
              View More +
            </button>
          </div>
        </div>
      </div>

      <div className='bg-gray-900 text-white py-8 sm:py-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8'>
        
            <div className='lg:col-span-1'>
              <div className='bg-yellow-400 inline-block px-4 py-2 rounded-lg mb-4'>
                <img
                  src="/images/image1.png"
                  className="h-8 sm:h-10 w-auto object-contain"
                />
              </div>
              <p className='text-xs sm:text-sm text-gray-400 leading-relaxed'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.
              </p>
            </div>

            <div>
              <h3 className='text-base sm:text-lg font-bold mb-3 sm:mb-4'>Company</h3>
              <ul className='space-y-2 text-xs sm:text-sm text-gray-400'>
                <li className='hover:text-white cursor-pointer transition'>About Us</li>
                <li className='hover:text-white cursor-pointer transition'>Contact Us</li>
              </ul>
            </div>

            <div>
              <h3 className='text-base sm:text-lg font-bold mb-3 sm:mb-4'>Our Policy</h3>
              <ul className='space-y-2 text-xs sm:text-sm text-gray-400'>
                <li className='hover:text-white cursor-pointer transition'>Terms & Conditions</li>
                <li className='hover:text-white cursor-pointer transition'>Privacy Policy</li>
                <li className='hover:text-white cursor-pointer transition'>FAQ</li>
              </ul>
            </div>

            <div>
              <h3 className='text-base sm:text-lg font-bold mb-3 sm:mb-4'>Business With Us</h3>
              <ul className='space-y-2 text-xs sm:text-sm text-gray-400'>
                <li className='hover:text-white cursor-pointer transition'>Corporate Taxi</li>
                <li className='hover:text-white cursor-pointer transition'>Vendor Login</li>
              </ul>
            </div>

            <div>
              <h3 className='text-base sm:text-lg font-bold mb-3 sm:mb-4'>Connect</h3>
              <div className='space-y-3 text-xs sm:text-sm text-gray-400'>
                <div className='flex items-center gap-2'>
                  <FaEnvelope className='text-white' />
                  <a href='mailto:connect@forsuretaxi.com' className='hover:text-white transition break-all'>
                    connect@forsuretaxi.com
                  </a>
                </div>
                <div className='flex items-center gap-2'>
                  <FaPhone className='text-white' />
                  <a href='tel:+919101110100' className='hover:text-white transition'>
                    +91-91XXXXXXXXX
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='bg-black text-white py-4'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row justify-between items-center gap-4'>
          <p className='text-xs sm:text-sm text-gray-400'>
            © Copyright 2024. All Right Reserved
          </p>
          
          <div className='flex gap-3 sm:gap-4'>
            <a 
              href='https://facebook.com' 
              target='_blank' 
              rel='noopener noreferrer'
              className='w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all'
            >
              <FaFacebookF className='text-white text-sm' />
            </a>
            <a 
              href='https://instagram.com' 
              target='_blank' 
              rel='noopener noreferrer'
              className='w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all'
            >
              <FaInstagram className='text-white text-sm' />
            </a>
            <a 
              href='https://twitter.com' 
              target='_blank' 
              rel='noopener noreferrer'
              className='w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all'
            >
              <FaTwitter className='text-white text-sm' />
            </a>
            <a 
              href='https://youtube.com' 
              target='_blank' 
              rel='noopener noreferrer'
              className='w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all'
            >
              <FaYoutube className='text-white text-sm' />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
