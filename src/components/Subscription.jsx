import React from 'react'

const Subscription = () => {
  function onSubmitHandler(e) {
    e.preventDefault();
  }
  return (
    <div className='flex flex-col gap-5 items-center justify-center py-20 px-4'>
        <h1 className='text-center font-medium text-2xl sm:text-3xl text-gray-800'>Subscribe now & get 20% off</h1>
        <p className='text-gray-500 text-md text-center'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>

        <form onSubmit={onSubmitHandler} className='w-full  flex justify-center'>
            <input className='w-full sm:w-2/4 border border-gray-400 outline-none px-2' type="email" placeholder='Enter your email' required/>
            <button className='text-sm sm:text-base font-medium bg-black text-white py-4 px-8 cursor-pointer' type="submit">SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default Subscription