import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Pickup() {

  let  navigate = useNavigate()

  
let handleSubmit67 = (kes67)=>{
    kes67.preventDefault();

    navigate('/')




}
  





return (
    <div className='h-[100vh] w-[full] bg-[gray]  justify-center items-center text-3xl font-bold text-red-700' >
    <cent className='h-[50px] w-[full] place-content-center'><h1>Fill THE FORM BELLOW TO CLAIM YOUR LOST ITEM</h1></cent>
    <section className='h-[500px] w-[1000px] bg-[orange] gap-5 justify-center items-center ml-[260px]' >
    
    <p className='text-black'>FULL NAME<input className='h-[30px] w-[250px] bg-[white] ' type='text'></input></p>
    
    <p className='text-black'>DATE ITEM WENT MISSING<input className='h-[30px] w-[250px] bg-[white] ' type='text'></input></p>
   
    <p className='text-black'>PROOF OF IDENTIFICATION<input className='h-[30px] w-[250px] bg-[gray] text-1xl ' type='file'></input></p>
   
    </section>

   <p><button onClick={handleSubmit67} className='h-[50px] w-[120px] bg-[black] text-2xl font-bold ml-[690px] mt-3 text-white rounded-3xl hover:bg-green-400'>SUBMIT</button></p>
    
    </div>
  )
}

export default Pickup