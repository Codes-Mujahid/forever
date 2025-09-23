
import Title from './Title'
import { useContext, useEffect, useState } from 'react';
import {ShopContext} from '../context/ShopContext.jsx';
import ProductItems from './ProductItems.jsx';
const LatestCollection = () => {
      const {products}= useContext(ShopContext)
      const[latestProducts, setLatestProducts]= useState([])

      useEffect(()=> {
        setLatestProducts(products.slice(0, 10))
      },[]);
  return (
    <div>
        {/* title */}
        <div className='flex flex-col justify-center items-center py-8'>
            <Title text1='LATEST' text2='COLLECTION'/>
            <p className='font-light text-gray-500 text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure velit esse quaerat eligendi repellat alias sequi harum eum eveniet deleniti!</p>
        </div>
        
        {/* rendering products */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 overflow-hidden'>
            {/* items show korar jonno alada props component structure create korte hobe */}
            {latestProducts.map((el, idx)=>
              <ProductItems key={idx} id={el._id} image={el.image} name={el.name} price={el.price} />
            )}
        </div>
    </div>
  )
}

export default LatestCollection