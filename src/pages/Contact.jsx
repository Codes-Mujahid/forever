import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets.js'
import Subscription from '../components/Subscription.jsx'
const Contact = () => {
  return (
    <div className='border-t border-t-gray-300 pt-8'>
      <div className='flex flex-col items-center gap-8'>
        <Title text1={'CONTACT'} text2={'US'} />
        <div className='flex flex-col mt-8 sm:flex-row justify-center gap-8'>
          <img className='w-full sm:w-[40%]' src={assets.contact_img} alt="" />
          <div className='flex flex-col justify-center gap-3'>
            <p className='font-medium '>OUR STORE</p>
            <p className='text-gray-500 font-light'>54709 Willms Station</p>
            <p className='text-gray-500 font-light'>Suite 350, Washington, USA</p>
            <p className='text-gray-500 font-light'>Tel: (415) 555-0132</p>
            <p className='text-gray-500 font-light'>Email: admin@forever.com</p>
          </div>
        </div>
      </div>
      <Subscription />
    </div>
  )
}

export default Contact