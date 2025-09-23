import { NavLink } from "react-router-dom";
import {assets} from '../assets/assets.js'
import { useState } from "react";

const Navbar = () => {
    const [menu, setMenu]= useState(false)
  return (
    <div className="py-4 flex items-center justify-between">
        <NavLink to='/' ><img className="w-36" src={assets.logo} alt="" /></NavLink>
        <ul className="hidden sm:flex gap-4 font-medium text-gray-700">
            <NavLink to='/' className='flex flex-col items-center' >
            <p>Home</p>
            <hr className="w-2/4 border-none bg-gray-700 h-[1.5px] hidden" />
            </NavLink>
            <NavLink to='/collection' className='flex flex-col items-center' >
            <p>Collection</p>
            <hr className="w-2/4 border-none bg-gray-700 h-[1.5px] hidden" />
            </NavLink>
            <NavLink to='/about' className='flex flex-col items-center' >
            <p>About</p>
            <hr className="w-2/4 border-none bg-gray-700 h-[1.5px] hidden" />
            </NavLink>
            <NavLink to='/contact' className='flex flex-col items-center' >
            <p>Contact</p>
            <hr className="w-2/4 border-none bg-gray-700 h-[1.5px] hidden" />
            </NavLink>
        </ul>
        <div className="flex gap-6 items-center">
            <img className="w-5 cursor-pointer " src={assets.search_icon} alt="" />
            <div className="relative group">
                <img className="w-5 cursor-pointer" src={assets.profile_icon} alt="" />
                <div className="hidden group-hover:block absolute right-0 pt-4">
                    <div className="flex flex-col gap-2 py-3 px-5 w-36 font-medium bg-slate-100 text-gray-500 rounded">
                        <p className="cursor-pointer hover:text-black">My Profile</p>
                        <p className="cursor-pointer hover:text-black">Orders</p>
                        <p className="cursor-pointer hover:text-black">Logout </p>
                    </div>
                </div>
            </div>
            <NavLink className='relative'>
                <img className="w-5 cursor-pointer" src={assets.cart_icon} alt="" />
                <p className="h-4 w-4 font-medium text-[10px] bg-black text-white rounded-full absolute left-2 top-3 text-center ">3</p>
            </NavLink>
            <img onClick={()=> setMenu(!menu)} className="sm:hidden w-5 cursor-pointer" src={assets.menu_icon} alt="" />
        </div>

        {/* toogle menu options */}

        <div className={`absolute overflow-hidden top-0 right-0 bottom-0 transition-all bg-white ${menu? 'w-full': 'w-0'}`}>
            <div onClick={()=> setMenu(false)} className="flex items-center gap-3 px-5 py-3">
                <img className="h-4 rotate-180 " src={assets.dropdown_icon} alt="" />
                <p className="font-bold text-gray-600">Back</p>
            </div>
            <div className="flex flex-col">
                <NavLink onClick={()=>setMenu(false)} to='/' className=' pl-5 py-3'>HOME</NavLink>
                <NavLink onClick={()=>setMenu(false)} to='/collection'className=' pl-5 py-3' >COLLECTION</NavLink>
                <NavLink onClick={()=>setMenu(false)} to='/about' className=' pl-5 py-3'>ABOUT</NavLink>
                <NavLink onClick={()=>setMenu(false)} to='/contact' className=' pl-5 py-3'>CONTACT</NavLink>
            </div>
        </div>

    </div>
  )
}

export default Navbar