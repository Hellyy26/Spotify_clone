import React, { useContext } from 'react'
import { Playercontext } from '../context/Playercontext'

const Songitems = ({ name, image, desc, id }) => {
    const {playwithid}=useContext(Playercontext)
    return (
        <>
            <div onClick={()=>(playwithid(id))} className='p-2 px-2 min-w-[180px] rounded cursor-pointer hover:bg-[#ffffff26]'>
                <img src={image} className='rounded' alt="" />
                <p className='mt-2 mb-1 font-bold'>{name}</p>
                <p className='text-slate-200 text-sm'>{desc}</p>
            </div>
        </>
    )
}

export default Songitems
