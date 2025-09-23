import React from 'react'
import { assets } from '../assets/assets'
const Footer = () => {
  return (
    <div className='flex flex-col'>
        <div className='flex flex-col sm:flex-row justify-between items-start gap-5 py-20'>
            <div className='w-full sm:w-[50%]'>
                <img className='w-36 mb-4' src={assets.logo} alt="" />
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </div>
            <div>
                <h1 className='text-gray-600 font-medium text-2xl'>COMPANY</h1>
                <ul className='flex flex-col'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            <div>
                <h1 className='text-gray-600 font-medium text-2xl'>GET IN TOUCH</h1>
                <ul>
                    <li>+1-000-000-0000</li>
                    <p>forever@gmail.com</p>
                    <p>Facebook</p>
                    <p>Youtube</p>
                    <p>Instagram</p>
                </ul>
            </div>
        </div>
        <div className='border-t border-t-gray-400 py-4'>
            <p className='text-center text-sm text-gray-600'>
                &copy; 2025 Iqrasoft - All Rights Reserved.
            </p>
        </div>

    </div>
  )
}

export default Footer