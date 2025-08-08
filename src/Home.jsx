import React from 'react'
import { FaFacebook } from "react-icons/fa"
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";

function Home() {
  return (
    <div className='h-[100vh] w-[full] bg-[gray]  '>

<div className='h-[150px] w-[full] bg-[black] text-3xl text-orange-700 flex items-center gap-[40px]'><img className='h-[100px] w-[100px]' src="younggirl.png" alt="" /><h1>KES CAMPUS LOST & FOUND</h1>

<div className='h-[200px] w-[full] flex justify-center items-center gap-[50px] '>

 <div className='bg-blue-300 text-2xl text-center h-[50px] w-[120px] text-white font-bold rounded-1xl gap-[10px] flex items-center justify-center'><a href="">Home</a></div>
<div className='bg-green-300 text-2xl text-center h-[50px] w-[150px] text-white font-bold rounded-1xl gap-[10px] flex items-center justify-center'><a href="">Founditems</a></div>
<div className='bg-red-400 text-2xl text-center h-[50px] w-[160px] text-white font-bold rounded-1xl gap-[10px] flex items-center justify-center'><a href="">Postlostitems</a></div>
<div className='text-2xl text-center text-white'><a href="">About</a></div>
<div className='h-[100px] w-[300px] flex justify-end ' ><img src="lostandfound.jpg" alt="" /></div>



</div>




</div>

<section className='h-[700px] w-[full] bg-[gray] '><img src="Found2.jpg" alt="" className='h-[700px] w-[1900px]' /></section>
<footer className='h-[80px] w-[full] bg-[white] flex items-center justify-center'>

<div className='h-[80px] w-[300px] bg-[white] '><img src="Found.png" alt="" /></div> <div className='h-[100px] w-[600px] ml-7 mt-13'>Terms & Conditions privacy Policy</div>
<div className='h-[80px] w-[1300px] bg-[white] text-[#0000ffbc] flex justify-end text-4xl gap-3 mt-8 '><FaFacebook /><FaInstagramSquare /><FaYoutube /><FaWhatsappSquare /></div>
</footer>
    </div>
  )
}

export default Home