import React from 'react'
import { FaFacebook } from "react-icons/fa"
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';





function Home() {
  
 

let navigate = useNavigate()





let handleSubmit = (Kes)=>{

    Kes.preventDefault();

    navigate('/Founditems')

   
}


let handleSubmit1 = (Kes1)=>{

    Kes1.preventDefault();

    navigate('/About')

   
}


let handleSubmit2 = (Kes2)=>{

    Kes2.preventDefault();

    navigate('/Lostitems')
  
  
}


  
  
  return (
    <div className='h-[100vh] w-[full] bg-[gray]  '>

<div className='h-[120px] w-[full] bg-[indigo] text-3xl text-orange-300 flex items-center gap-[40px]'><img className='h-[120px] w-[150px]' src="campus house.jpg" alt="" /><h1>GROUPB CAMPUS LOST & FOUND</h1>

<div className='h-[200px] w-[full] flex justify-center items-center gap-[50px] '>

 <div className='bg-blue-300 text-2xl text-center h-[50px] w-[120px] text-white font-bold rounded-1xl gap-[10px] flex items-center justify-center'><a href="">Home</a></div>
<div onClick={handleSubmit} className='bg-green-300 text-2xl text-center h-[50px] w-[150px] text-white font-bold rounded-1xl gap-[10px] flex items-center justify-center'><a href="">Founditems</a></div>
<div onClick={handleSubmit2} className='bg-red-400 text-2xl text-center h-[50px] w-[160px] text-white font-bold rounded-1xl gap-[10px] flex items-center justify-center'><a href="">Postlostitems</a></div>
<div onClick={handleSubmit1} className='bg-amber-50 h-[50px] w-[160px] text-2xl text-center text-black font-bold gap[10px] flex items-center justify-center'><a href="">About</a></div>
<div className='h-[100px] w-[300px] flex justify-end ' ><img src="lostandfound.jpg" alt="" /></div>



</div>




</div>

<section className='h-[700px] w-[full] bg-[gray] '><img src="Homepage.png" alt="" className='h-[700px] w-[1900px]' /></section>

<footer className='h-[80px] w-[full] bg-[white] flex items-center justify-center'>

<div className='h-[80px] w-[300px] bg-[white] '><img src="Found.png" alt="" /></div> <div className='h-[100px] w-[600px] ml-7 mt-13'>Terms & Conditions privacy Policy</div>
<div className='h-[80px] w-[1300px] bg-[white] text-[#0000ffbc] flex justify-end text-4xl gap-3 mt-8 '><FaFacebook /><FaInstagramSquare /><FaYoutube /><FaWhatsappSquare /></div>
</footer>
    </div>
  )
}

export default Home