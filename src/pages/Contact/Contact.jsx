import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/footer/Footer'
import Star from '../../components/star/Star'

export default function Contact() {
  return <>
 <Navbar/>  
 <section className="contact p-5 ">
  <div className="header d-flex justify-content-center">
    <div className='text-center'>
      <h1>CONTACT SECTION</h1>
    <Star/>
    </div>
  </div>
  <div className="container ">
    <form className=' p-3  d-flex flex-column '>
    <div className='form row-gap-3'>
      <input type="text" name='name' placeholder='userName' className='form-control w-50' />
    <input type="text" name='age' placeholder='userAge' className='form-control w-50' />
    <input type="email" name='email' placeholder='userEmail' className='form-control w-50' />
    <input type="password" name='password' placeholder='userPassword' className='form-control w-50' />
    <div className='sub'>
      <button className='btn btn-success'>Submit</button>
    </div>
    
    </div>
    
    
    
 </form>
  </div>
 </section>

 <Footer/>
 </>
}
