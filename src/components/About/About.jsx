import React from 'react';
import { FaStar } from 'react-icons/fa'; 
import style from './About.module.css';

export default function About() {
  return (
    <div className={`${style.about} d-flex flex-column align-items-center justify-content-center text-white py-5 text-center`}>

    
      <h1 className="text-uppercase fw-bold mb-4">About Component</h1>

      
      <div className="d-flex align-items-center mb-3">
        <div className={style.line}></div>
        <FaStar className="mx-3" />
        <div className={style.line}></div>
      </div>
<div className='row justify-content-center text-white'>
  <div className='col-12 col-md-4 mb-4 mb-md-0'>
    <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization..</p>
  </div>
  <div className='col-12 col-md-4'>
    <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
  </div>
</div>






    </div>
  );
}
