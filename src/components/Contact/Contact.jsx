import React from 'react'
import { FaStar } from 'react-icons/fa';
import style from './Contact.module.css';
export default function Contact() {
  return <>
  
 <div className={`${style.contact} vh-100 container py-5 text-center`}>
      <h2 className="text-uppercase fw-bold mb-4">Contact Section</h2>

     
      <div className="d-flex align-items-center justify-content-center mb-4">
        <div className={style.line}></div>
        <FaStar className="mx-3" />
        <div className={style.line}></div>
      </div>

      
     <form className="w-75 mx-auto text-start mt-4">
  <input type="text" placeholder="userName" className={`${style['input-custom']} form-control`} />

  <input type="number" placeholder="userAge" className={`${style['input-custom']} form-control`} />

  <input type="email" placeholder="userEmail" className={`${style['input-custom']} form-control`} />

  <input type="password" placeholder="userPassword" className={`${style['input-custom']} form-control`} />

  <button type="submit" className="btn btn-success mt-2">Send Message</button>
</form>

    </div>
  
  
  </>
}
