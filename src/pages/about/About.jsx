import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/footer/Footer'
import Star from '../../components/star/Star'

export default function About() {
  return <>
 <Navbar/> 
 <section className="about vh-100 d-flex justify-content-center align-items-center">
  <div className='d-flex  flex-column align-items-center row-gap-3'>
    <div className='text-center'>
      <h1 className='text-white fw-bold'>ABOUT COMPONENT</h1>
  <Star/>
    </div>
  <div className="container">
    <div className="row">
      <div className="col-md-6">
        <div className="inner text-white">
          <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
      </div>
      <div className="col-md-6">
        <div className="inner text-white">
          <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
      </div>
    </div>
  </div>
  </div>
 </section>

 <Footer/>
 </> 
}
