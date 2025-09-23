import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets.js'
import Subscription from '../components/Subscription.jsx'
const About = () => {
  return (
    <div className='flex flex-col gap-4 border-t border-t-gray-300 pt-8'>
      <div className='flex flex-col gap-12 items-center'>
        <Title text1={'ABOUT'} text2={'US'}/>
        <div className='flex flex-col sm:flex-row gap-4 sm:gap-6 items-center'>
          <img className='w-full sm:w-[40%]' src={assets.about_img} alt="" />
          <p className='text-gray-500 font-light'>Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.</p>
        </div>
      </div>
      <div className='mt-16 flex flex-col gap-8'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
        <div className='flex flex-col sm:flex-row'>
          <div className='p-12 border border-gray-300'>
            <p className='mb-4 font-medium '>Quality Assurance:</p>
            <p className='font-light text-gray-500'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
          </div>
          <div className='p-12 border border-gray-300'>
            <p className='mb-4 font-medium '>Convenience:</p>
            <p className='font-light text-gray-500'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
          </div>
          <div className='p-12 border border-gray-300'>
            <p className='mb-4 font-medium '>Exceptional Customer Service:  </p>
            <p className='font-light text-gray-500'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
          </div>
        </div>
      </div>
      <Subscription/>
    </div>
  )
}

export default About