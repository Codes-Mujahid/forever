import { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext';
import ShowBestSeller from './ShowBestSeller';

const BestSeller = () => {
    const {products}= useContext(ShopContext)
    const[bestSeller, setBestSeller]= useState([]);

    useEffect(()=> {
        const bestProducts= products.filter((el)=> (el.bestseller))
        setBestSeller(bestProducts.slice(0, 5))
    },[])
  return (  
    <div className='py-10'>
        <div className='flex flex-col justify-center items-center'>
            <Title text1='BEST' text2='SELLERS' />
            <p className='text-center text-gray-500 font-light'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.</p>
        </div>

        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 mt-12 gap-5'>
            {bestSeller.map((el, idx)=> (
                <ShowBestSeller key={idx} id={el._id} image={el.image} name={el.name} price={el.price}/>
            ))}
        </div>
    </div>
  )
}

export default BestSeller