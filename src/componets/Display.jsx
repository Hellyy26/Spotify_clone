import React, { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Displayhome from './Displayhome'
import Displayalbum from './Displayalbum'
import { albumsData } from '../assets/assets'


const Display = () => {
  const displayref = useRef()
  const location = useLocation()
  const isalbum = location.pathname.includes("album")
  // console.log(isalbum)
  // console.log(location)


  // .slice() is a string method that extracts part of a string.
  // A negative index means "start counting from the end"
  // slice(-1) → Gets the last character of the string.
  // slice(-2) → Gets the last two characters.
  const albumid = isalbum ? location.pathname.slice(-1) : ""
  // console.log(albumid)
  // const bgcolor = albumsData[Number(albumid)].bgColor;
  const id = Number(albumid);
  const album = albumsData[id];
  const bgcolor=album.bgColor
  // console.log(album);           // Logs the entire album object
  // console.log(album.bgColor);   // Logs only bgColor
  // console.log(bgcolor)

  useEffect(()=>{
    if(isalbum){
      displayref.current.style.background=`linear-gradient(${bgcolor},#121212)`
    }
    else{
      displayref.current.style.background="#121212"
    }
  },[isalbum,bgcolor])


  return (
    <>
      <div ref={displayref} className='bg-[#121212] w-[100%] lg:w-[75%] m-2 px-6 pt-4 rounded overflow-auto text-white lg:ml-0 ' >
        <Routes>
          <Route path='/' element={<Displayhome />} />
          <Route path='/album/:id' element={<Displayalbum />} />
        </Routes>
      </div>
    </>
  )
}
export default Display