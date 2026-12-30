import React from 'react'
// import {data} from './data'
import ProgressBar from '@ramonak/react-progress-bar'
const SlideBarr = () => {
  return (
    <>
 <div className='text-5xl italic font-bold text-center mt-20'>
    SLIDE BARR
 </div>
 <div>
  <ProgressBar  animateOnRender={true} completed={70} />
 </div>
 
 
    </>
  )
}

export default SlideBarr
