import React from 'react'

export default function Footer() {
  return <>
  <section className='endpage p-5'>
    <div className="container">
        <div className="row gy-4">
            <div className="col-md-4">
                <div className="inner text-white text-center">
                    <h2>LOCATION</h2>
                    <h4>2215 John Daniel Drive</h4>
                    <h5>Clark, MO 65243</h5>
                </div>
            </div>
             <div className="col-md-4">
                <div className="inner text-white text-center">
                    <h2>AROUND THE WEB</h2>
                    <div className='d-flex justify-content-center'>
                        <div className="icons d-flex column-gap-2">
                        <div className="end_icon d-flex justify-content-center align-items-center">
                            <i className="bi bi-facebook text-white"></i>

                        </div>
                        <div className="end_icon d-flex justify-content-center align-items-center">
                            <i className="bi bi-twitter text-white"></i>

                        </div>
                        <div className="end_icon d-flex justify-content-center align-items-center">
                            <i className="bi bi-linkedin text-white"></i>

                        </div>
                        <div className="end_icon d-flex justify-content-center align-items-center">
                            <i className="bi bi-globe text-white"></i>

                        </div>
                    </div>
                    </div>
                </div>
            </div>
             <div className="col-md-4">
                <div className="inner text-white text-center">
                    <h2>ABOUT FREELANCER</h2>
                    <p>Freelance is a free to use, licensed Bootstrap theme created  by Route</p>
                </div>
            </div>
        </div>
    </div>



  </section>
  <section className="footer p-3">
    <div className='d-flex justify-content-center align-items-center'>
        <p>Copyright © Your Website 2021</p>
    </div>
  </section>
  
  
  </>
}
