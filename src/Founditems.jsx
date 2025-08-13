import React from 'react'
import { FaFacebook } from "react-icons/fa"
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';


function Founditems() {

let navigate = useNavigate()



  let handleSubmit3 = (Kes3)=>{

    Kes3.preventDefault();

    navigate('/Thankyoupage')
  
  
}




  return (
    <div className='h-[1200px] w-[full] bg-gray-300  justify-center'>


      


<div className='h-[50px] w-[full] bg-[#5e39aa8f] font-bold text-3xl text-center text-green-800'><h1>IDENTIFY THE LOST ITEM BY FILLING THE FORM CORRECTLY</h1></div>



      <section className='h=[280px] w-[1000px] bg-[#00ffdd51] shadow-1xl ml-70'>

          <div className=' text-3xl text-black'><h1>Report Title*</h1>
          
            
          
          </div>
           <input type='text' className='h-[50px] w-[600px] bg-[white] mt-3 mb-2 '></input>

           <p>This Should Contain the Title of Property You are Reporting</p>

           <div className='text-3xl mb-5 '>Image*</div>
             <input type='file' className='h-[40px] w-[200px] bg-[gray] flex  border-2 mt-2 items-center'></input>
              <p>Maximum File Type 5Mb</p>
               <p className='text-2xl mt-2'>Upload Image Of Items being Reported</p>

               <p className='text-2xl mt-3'>Description*</p>
               <input type='text' className='h-[100px] w-[800px] bg-[white] '></input>

               <p className='text-1xl'>This should contain useful and detailed information about the property being reported eg. inscriptions, colour etc.</p>
                  <p className='mt-3 text-3xl'>Report Type*</p>
                    <div className='h-[100px] w-[100px] text-2xl mt-3 '><input type='checkbox' className='h-[20px] w-[20px]'></input>Found</div>

                      <p className='text-3xl '>Locaction*</p>
                      <input type='text' className='h-[50px] w-[600px] bg-[white]'></input>


                       <p className='text-3xl mt-3'>The date the property was found*</p>
                        <input type='date' className='h-[50px] w-[600px] bg-[white] text-1xl'></input>
                        <p>Select the date when this property was found as it may differ from when it's being reported</p>
                        <p className='mt-3 text-3xl'>Phone Number*</p>
                        <input type='text' className='h-[50px] w-[600px] bg-[white]'></input>
                        <p className='mt-3 text-3xl' >Email</p>
                        <input type='email' className='h-[50px] w-[600px] bg-[white]'></input>
                        <p><button onClick={handleSubmit3} className='h-[50px] w-[100px] font-bold bg-[green] hover:bg-black  text-white border-2 text-1xl mt-5 rounded-1xl ml-50'>Submit Report</button></p>
     
     
     
     
     
     
     
     
     
     
     
     
     
     
     
     
    

     
     
     
     
     
     
     
     
     
     
     
     
     
     
     
      </section>

      <footer className='h-[80px] w-[full] bg-[white] flex items-center justify-center mt-1'>
      
      <div className='h-[50px] w-[300px] bg-[white] '><img src="Found.png" alt="" /></div> <div className='h-[100px] w-[600px] ml-7 mt-13'>Terms & Conditions privacy Policy</div>
      <div className='h-[80px] w-[1300px] bg-[white] text-[#0000ffbc] flex justify-end text-4xl gap-3 mt-8 '><FaFacebook /><FaInstagramSquare /><FaYoutube /><FaWhatsappSquare /></div>
      </footer>

      
     
    
   
    </div>
  )
}

export default Founditems