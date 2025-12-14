import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/footer/Footer'
import Star from '../../components/star/Star'
import img1 from '../../assets/images/poert1.png'
import img2 from '../../assets/images/port2.png'
import img3 from '../../assets/images/port3.png'
import Modal from '../../components/modal/Modal'
export default function Portfolio() {
  const [open,setopen]=useState(false)
  const [image,setimage]=useState(null)
  return <>
   {open?<Modal img={image} open={setopen}/>:''}
     <Navbar/>
    
     <section className="portfolio min-vh-100 pb-3">
      <div className="header d-flex flex-column align-items-center">
        <div className='text-center'>
          <h1 className='text-black'>PORTFOLIO COMPONENT</h1>
        <Star/>
        </div>
      </div>
      <div className="container">
        <div className="row gy-3 mt-3">
          <div className="col-md-4">
            <div className="inner position-relative">
              <img src={img1} className='w-100' alt="" />
            <div className="layer d-flex justify-content-center align-items-center">
              <div className="layer_content">
                <button className='plus_button' onClick={function(){
                  setopen(true)
                  setimage(img1)
                }}><i class="bi bi-plus-lg text-white"></i></button>
              </div>
            </div>
            </div>

          </div>
          <div className="col-md-4">
            <div className='inner position-relative'>
            <img src={img2} className='w-100' alt="" />
             <div className="layer d-flex justify-content-center align-items-center">
              <div className="layer_content">
                <button className='plus_button' onClick={function(){
                  setopen(true)
                  setimage(img2)
                }}><i className="bi bi-plus-lg text-white"></i></button>
              </div>
            </div>
          </div></div>
          <div className="col-md-4">
            <div className='inner position-relative'>
            <img src={img3} className='w-100' alt="" />
             <div className="layer d-flex justify-content-center align-items-center">
              <div className="layer_content">
               <button className='plus_button' onClick={function(){
                  setopen(true)
                  setimage(img3)
                }}><i className="bi bi-plus-lg text-white"></i></button>
              </div>
            </div>
          </div></div>
          <div className="col-md-4">
            <div className='inner position-relative'>
            <img src={img1} className='w-100' alt="" />
             <div className="layer d-flex justify-content-center align-items-center">
              <div className="layer_content">
               <button className='plus_button' onClick={function(){
                  setopen(true)
                  setimage(img1)
                }}><i className="bi bi-plus-lg text-white"></i></button>
              </div>
            </div>
          </div></div>
          <div className="col-md-4">
            <div className='inner position-relative'>
            <img src={img2} className='w-100' alt="" />
             <div className="layer d-flex justify-content-center align-items-center">
              <div className="layer_content">
                <button className='plus_button' onClick={function(){
                  setopen(true)
                  setimage(img2)
                }}><i className="bi bi-plus-lg text-white"></i></button>
              </div>
            </div>
          </div></div>
          <div className="col-md-4">
            <div className='inner position-relative'>
            <img src={img3} className='w-100' alt="" />
             <div className="layer d-flex justify-content-center align-items-center">
              <div className="layer_content">
              <button className='plus_button' onClick={function(){
                  setopen(true)
                  setimage(img3)
                }}><i className="bi bi-plus-lg text-white"></i></button>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
     </section>

     <Footer/>
  </>
}
