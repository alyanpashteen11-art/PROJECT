

import React from 'react'

const Home = () => {
  return (
    <div>

        <div className=' flex justify-center items-center '>
         <div className='bg-amber-400 w-80 h-100 rounded-2xl border-2  '>

            <h1 className='text-3xl  flex justify-center items-center mt-5 text-blue-600'>Login To Accuont</h1>
             <input className='bg-white border-2  m-11 h-8 w-60  ' type="text"placeholder='Enter your Name' />
             <input className='bg-white border-2  m-11 h-8 w-60  ' type="text"placeholder='Enter your passwed' />
             <input className='bg-white border-2  m-11 h-8 w-60  ' type="text"placeholder='Enter your emil namber' />
            </div>

        </div>

       
      
    </div>
  )
}

export default Home
