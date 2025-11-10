import React, { useState } from 'react'
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io'
import { FaTaxi, FaUsers, FaMapMarkerAlt } from 'react-icons/fa'
import { MdTour } from 'react-icons/md'

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'Who is ForSureTaxi ?',
      answer: 'For Sure Taxi is a true, service based online car booking portal delivering required car rental services in in metro as well as small town and cities within India, always at the scheduled time. ForSureTaxi is a complete car rental solution for local, outstation or holidays tour.'
    },
    {
      question: 'What are our current cities of operation ?',
      answer: 'For Sure Taxi is a true, service based online car booking portal delivering required car rental services in in metro as well as small town and cities within India, always at the scheduled time. ForSureTaxi is a complete car rental solution for local, outstation or holidays tour.'
    },
    {
      question: 'How For Sure Taxi is different from another cab venders ?',
      answer: 'For Sure Taxi is a true, service based online car booking portal delivering required car rental services in in metro as well as small town and cities within India, always at the scheduled time. ForSureTaxi is a complete car rental solution for local, outstation or holidays tour.'
    },
    {
      question: 'Why I should book through For Sure Taxi ?',
      answer: 'For Sure Taxi is a true, service based online car booking portal delivering required car rental services in in metro as well as small town and cities within India, always at the scheduled time. ForSureTaxi is a complete car rental solution for local, outstation or holidays tour.'
    },
    {
      question: 'How do I book through For Sure Taxi ?',
      answer: 'For Sure Taxi is a true, service based online car booking portal delivering required car rental services in in metro as well as small town and cities within India, always at the scheduled time. ForSureTaxi is a complete car rental solution for local, outstation or holidays tour.'
    }
  ]

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className='space-y-6 sm:space-y-8'> 
      
      <div>
        <h2 className='text-2xl sm:text-3xl font-bold mb-4 sm:mb-6'>Why For Sure Taxi</h2>
        
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5'>
          {[
            { Icon: FaTaxi, count: '6000+', label: 'Taxis' },
            { Icon: FaUsers, count: '15000+', label: 'Drivers' },
            { Icon: FaMapMarkerAlt, count: '250+', label: 'Cites Presence' },
            { Icon: MdTour, count: '17000+', label: 'Tour Packages' }
          ].map((item, index) => (
            <div 
              key={index} 
              className='border-[3px] border-yellow-400 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center hover:shadow-lg transition-all bg-white'
            >
              <item.Icon className='text-4xl sm:text-6xl mb-3 sm:mb-4 text-gray-800' />
              <h3 className='text-xl sm:text-2xl font-bold mb-1'>{item.count}</h3>
              <p className='text-xs sm:text-sm font-semibold text-gray-700'>{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className='border-[3px] rounded-lg p-4 sm:p-8 bg-white shadow-lg'>
        <h2 className='text-2xl sm:text-3xl font-bold mb-4 sm:mb-6'>FAQ</h2>
        
        <div className='space-y-3 sm:space-y-4'>
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className='border-b-2 border-gray-200 last:border-b-0'
            >
              <button
                onClick={() => toggleFaq(index)}
                className='w-full flex justify-between items-center py-3 sm:py-4 text-left hover:text-blue-600 transition-colors'
              >
                <span className='text-sm sm:text-base font-semibold pr-4'>
                  {index + 1}. {faq.question}
                </span>
                <span className='text-xl flex-shrink-0'>
                  {openIndex === index ? (
                    <IoIosArrowUp className='text-blue-600' />
                  ) : (
                    <IoIosArrowDown className='text-gray-600' />
                  )}
                </span>
              </button>
              
              {openIndex === index && (
                <div className='pb-3 sm:pb-4 pr-4 sm:pr-8 bg-yellow-50 p-3 sm:p-4 rounded-lg mb-3 sm:mb-4 transition-all duration-300'>
                  <p className='text-xs sm:text-sm text-gray-700 leading-relaxed'>
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className='flex justify-center'>
        <button className='bg-yellow-400 text-black font-bold px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg hover:bg-yellow-500 transition-all shadow-md text-sm sm:text-base'>
          View More
        </button>
      </div>

    </div>
  )
}

export default Faq
