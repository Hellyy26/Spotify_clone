import { useContext } from 'react'
import Sidebar from './componets/Sidebar'
import Player from './componets/Player'
import Display from './componets/Display'
import { Playercontext } from './context/Playercontext'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Search from './componets/Search'


const App = () => {
  const { audioref, track } = useContext(Playercontext)
  return (
    <>
      <div className='h-screen bg-black'>
        <div className='h-[90%] flex'>
          {/* <Router>
            <Routes>
              <Route  path="/" element={<Display />}></Route>
              <Route path="/search" element={<Search />} />
            </Routes>
          </Router> */}
        
            <Sidebar/>


            <Display/>
        </div>
        <Player/>
        <audio ref={audioref} src={track.file} preload='auto'></audio>

       </div>


      

    </>

  )
}


export default App

