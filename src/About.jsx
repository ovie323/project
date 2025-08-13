import React from 'react'
import { FaFacebook } from "react-icons/fa"
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

function About() {



let navigate = useNavigate()


let handleSubmit4 = (Kes4)=>{

    Kes4.preventDefault();

    navigate('/Contactus')

   
}




  return (
    <div><section className='h-[600px] w-[full] bg-green-200'><h2 className='text-bold text-5xl flex items-center justify-center'>About Us</h2><p className='flex justify-center text-2xl mt-2'>Our Primary Goal Is To Help Find Misplaced Properties.</p><p className='flex items-center justify-center mt-2 text-2xl'>The Lost and Found is an initiative created by The lost and found company Ltd to initially help students in higher institutions find and claim any kind of valuable item they misplaced. Our service is now available to the general public.</p><br></br><p className='flex justify-center items-center mt-2 text-2xl'>We allow users post found items on our website and promote the report on all our platforms until we find and return the item to the rightful owner. We are poised to solved any problem related to missing properties the best way we can, our service is also free.</p><p className='text-4xl flex justify-center items-center font-bold mt-2'>Become Our Partner and Push The Platform</p><div onClick={handleSubmit4} className='h-[60px] w-[130px] bg-orange-400 flex justify-center items-center rounded-2xl ml-170 mt-5 text-white font-bold hover:to-blue-500 active:bg-green-400'>CONTACT US</div></section>
    
   <footer className='h-[80px] w-[full] bg-[white] flex items-center justify-center'>
   
   <div className='h-[80px] w-[300px] bg-[white] '><img src="Found.png" alt="" /></div> <div className='h-[100px] w-[600px] ml-7 mt-13'>Terms & Conditions privacy Policy</div>
   <div className='h-[80px] w-[1300px] bg-[white] text-[#0000ffbc] flex justify-end text-4xl gap-3 mt-8 '><FaFacebook /><FaInstagramSquare /><FaYoutube /><FaWhatsappSquare /></div>
   </footer>
    
    </div>
  )
}

export default About