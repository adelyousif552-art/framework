import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import x from '../../assets/images/avataaars.svg'
import Footer from '../../components/footer/Footer'
import Star from '../../components/star/Star'

export default function Home() {
  return <>
    
    <Navbar/>
    <div className='home_content d-flex justify-content-center vh-100 align-items-center'>

      <div className='text-center'>
        <img src={x} className='w-100 ' alt="" />
        <h3 className='mt-5'>START FRAMEWORK</h3>
        <Star/>
      
      <p className='text-white mt-3'>Graphic Artist - Web Designer - Illustrator</p>
      </div>
      
    </div>
    <Footer/>
    
    
    </>
  
}
