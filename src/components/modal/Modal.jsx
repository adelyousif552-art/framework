import React from 'react'

export default function Modal({img,open}) {
  return <>
  
  <div onClick={function(){
    open(false)
  }} className=' position-fixed top-0 start-0 end-0 bottom-0 modal12 bg-primary bg-opacity-25 d-flex justify-content-center align-items-center'>
    <div className='img_modal'>
        <img src={img} className='w-100' alt="image" onClick={function(e){
            e.stopPropagation()
        }
        
        } />
    </div>
  </div>
  
  </>
}
