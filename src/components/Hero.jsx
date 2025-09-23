import {assets} from '../assets/assets.js'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-500'>
        {/* hero left */}
        <div className='w-full py-8 sm:w-1/2 flex justify-center items-center'>
            <div>
                <div className='flex items-center gap-2'>
                    <div className='w-8 sm:w-11 h-[2px] bg-gray-500'></div>
                    <p className='font-medium text-gray-600 text-sm sm:text-base'>OUR BESTSELLERS</p>
                </div>
                <h1 className='prata-regular text-3xl py-4 sm:text-4xl'>Latest Arrivals</h1>
                <div className='flex items-center gap-2'>
                    <p className='font-medium text-gray-600 text-sm sm:text-base'>SHOP NOW</p>
                    <div className='w-8 sm:w-11 h-[2px] bg-gray-500'></div>
                </div>
            </div>
        </div>
        {/* hero right */}
        <img className='w-full sm:w-1/2 ' src={assets.hero_img} alt="" />
    </div>
  )
}

export default Hero