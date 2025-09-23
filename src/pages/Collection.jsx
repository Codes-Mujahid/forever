import { useContext, useEffect, useState } from 'react'
import {assets} from '../assets/assets.js'
import Title from '../components/Title.jsx'
import { ShopContext } from '../context/ShopContext.jsx'
import ProductItems from '../components/ProductItems.jsx'

const Collection = () => {
  const[visible, setVisible]= useState(false)
  const {products}= useContext(ShopContext);
  const [productList, setProductList]= useState([])

  useEffect(()=> {
    setProductList(products)
  },[])
  return (
    <div className='flex flex-col sm:flex-row gap-2 sm:gap-10 pt-10 border-t border-t-gray-300'>
      {/* CONTENT LEFT */}
      <div className='min-w-60'>
          <p onClick={()=>setVisible(!visible)} className='flex flex-row items-center gap-3 text-xl cursor-pointer text-gray-700'>FILTERS <img className={`h-4 sm:hidden`} src={assets.dropdown_icon} alt="" /></p>
        <div className={`${visible? 'block': 'hidden'} sm:block`}>
          <div className='border border-gray-400 p-3 mt-4'>
            <p className='mb-4 text-sm font-medium'>CATEGORIES</p>
            <div className='flex flex-col gap-2 text-gray-400 font-light'>
                <p className='flex gap-2 items-center'><input type="checkbox" value='Men'/> Men</p>
                <p className='flex gap-2 items-center'><input type="checkbox" value='Women'/> Women</p>
                <p className='flex gap-2 items-center'><input type="checkbox" value='Kids'/> Kids</p>
            </div>
          </div>

          <div className='border border-gray-400 p-3 mt-4'>
            <p className='mb-4 text-sm font-medium'>TYPE</p>
            <div className='flex flex-col gap-2 text-gray-400 font-light'>
                <p className='flex gap-2 items-center'><input type="checkbox" value='Topware'/> Topware</p>
                <p className='flex gap-2 items-center'><input type="checkbox" value='Bottomware'/> Bottomware</p>
                <p className='flex gap-2 items-center'><input type="checkbox" value='Winterware'/> Winterware</p>
            </div>
          </div>
        </div>
      </div>

    {/* CONTENT RIGHT */}
      <div className='flex-1 '>
        <div className='flex justify-between items-center mb-6'>
          <Title text1={'ALL'} text2={'COLLECTION'}/>
          <select name="" id="" className='p-2 border border-gray-400 outline-none text-sm'>
            <option value="relavant">Sort by: Relavant</option>
            <option value="low-high">Sort by: Low - High</option>
            <option value="high-low">Sort by: High - Low</option>
          </select>
        </div>
        {/* rendering products */}
        <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            productList.map((el, idx)=> 
              <ProductItems key={idx} id={el._id} image={el.image} name={el.name} price={el.price} />
            )
          }
        </div>
      </div>

    </div>
  )
}

export default Collection