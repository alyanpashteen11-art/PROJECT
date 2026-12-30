import React from 'react'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Createjob from './pages/Createjob'
import AllJobs from './pages/AllJobs'
import UpdateJob from './pages/UpdateJob'
const App = () => {
  return (
    <div>
      
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Home/>}/>
     <Route path='/createjob' element={<Createjob/>}/>
     <Route path='/all-jobs' element={<AllJobs/>}/>
     <Route path='/update-job' element={<UpdateJob/>}/>

   </Routes>
   </BrowserRouter>


    </div>
  )
}

export default App
