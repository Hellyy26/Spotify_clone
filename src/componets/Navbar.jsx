import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import PremiumPage from './PremiumPage'
import ProfileMenu from './ProfileMenu '

const Navbar = () => {
  const navigate = useNavigate()
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);
  return (
    <>
      <div className='w-full flex justify-between items-center font-semibold'>
        <div className='flex items-center gap-2'>
          <img onClick={() => navigate(-1)} src={assets.arrow_left} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' alt="" />
          <img onClick={() => navigate(1)} src={assets.arrow_right} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' alt="" />
        </div>

        <div className='flex items-center gap-4'>
          {/* <p className='bg-white text-black px-4 py-1 text-[15px] rounded-2xl hidden md:block cursor-pointer'>Explore Premium</p> */}
          <p
            className="bg-white text-black px-4 py-1 text-[15px] rounded-2xl cursor-pointer"
            onClick={() => setIsPremiumOpen(true)}
          >
            Explore Premium
          </p>
          <p className='py-1 px-3 bg-black rounded-2xl text-[15px] cursor-pointer'><a href="https://www.spotify.com/in-en/download/windows/" target="_blank">Install app</a></p>
          {/* <p className='bg-purple-500 text-black w-7 h-7 rounded-full flex items-center justify-center'>H</p> */}
          <ProfileMenu/>

        </div>
      </div>

      <div className='flex items-center gap-2 mt-4'>
        <p className='px-4 py-1 bg-white text-black rounded-2xl cursor-pointer'>All</p>
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Music</p>
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Podcast</p>
      </div>
      {isPremiumOpen && <PremiumPage onClose={() => setIsPremiumOpen(false)} />}
    </>
  )
}

export default Navbar
