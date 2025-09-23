import React from 'react'
import {assets} from '../assets/assets.js'
const OurPolicy = () => {
  return (
    <div className='flex flex-col gap-8 sm:flex-row justify-around py-20 '>
        <div className='flex flex-col items-center'>
            <img className='w-12 mb-8' src={assets.exchange_icon} alt="" />
            <p className='font-medium text-gray-700'>Easy Exchange Policy</p>
            <p className='text-center text-gray-500 text-sm'>We offer hassle free exchange policy</p>
        </div>
        <div className='flex flex-col items-center'>
            <img className='w-12 mb-8' src={assets.quality_icon} alt="" />
            <p className='font-medium text-gray-700'>Easy Exchange Policy</p>
            <p className='text-gray-500 text-center text-sm'>We offer hassle free exchange policy</p>
        </div>
        <div className='flex flex-col items-center'>
            <img className='w-12 mb-8' src={assets.support_img} alt="" />
            <p className='font-medium text-gray-700'>Easy Exchange Policy</p>
            <p className='text-gray-500 text-center text-sm'>We offer hassle free exchange policy</p>
        </div>
    </div>
  )
}

export default OurPolicy