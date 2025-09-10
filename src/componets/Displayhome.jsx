// import React from 'react'
import Navbar from './Navbar'
import { albumsData, songsData } from '../assets/assets'
import Albumitem from './Albumitem'
import Songitems from './Songitems'


const Displayhome = () => {
    return (
        <>
            <Navbar />
            {/* <div className='my-5 text-2xl flex font-bold'> */}
            {/* <div className='my-5 text-2xl font-bold'> */}
            <div className='mb-4'>
                <h1 className='my-5 text-2xl font-bold'>Features Charts</h1>
                <div className='flex overflow-auto'>
                    {
                        albumsData.map((items, index) => (<Albumitem key={index} name={items.name}
                            desc={items.desc} id={items.id} image={items.image} />))
                    }
                </div>
            </div>

            <div className='mb-4'>
                <h1 className='my-5 text-2xl font-bold'>Todays's biggest Hits</h1>
                <div className='flex overflow-auto'>
                    {
                       songsData.map((items,index)=>(<Songitems key={index} name={items.name} desc={items.desc} id={items.id} image={items.image} />))
                    }
                </div>
            </div>
        </>
    )
}

export default Displayhome
