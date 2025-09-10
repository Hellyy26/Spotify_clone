import React from 'react'
import { useNavigate } from 'react-router-dom'

const Albumitem = ({image,name,desc,id}) => {

  const navigate=useNavigate()
  return (
    <>
       
           <div onClick={()=>navigate(`/album/${id}`)} className='p-2 px-2 min-w-[180px] rounded cursor-pointer hover:bg-[#ffffff26]'>
            <img src={image} className='rounded' alt="" />
            <p className='mt-2 mb-1 font-bold'>{name}</p>
            <p className='text-slate-200 text-sm'>{desc}</p>
        
        </div>
    </>
  )
}

export default Albumitem
