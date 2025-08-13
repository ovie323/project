import React from 'react'
import { useNavigate } from 'react-router-dom';

function Lostitems() {

    let navigate = useNavigate()

let handleSubmit6 = (Kes6)=>{

    Kes6.preventDefault();

    navigate('/Pickup')

   
}


  return (
    <div className='h-[100vh] w-[full] bg-[#00800022] flex gap-2 flex-wrap justify-between'>


<section onClick={handleSubmit6} className='h-[300px] w-[400px] bg-[yellow] gap-3 mt-3 ml-3'><img src="schoolbag.webp" alt="" className='h-[300px] w-[400px]'/><p><h1>Found at Faculty Of Art on 11/08/25</h1></p></section>
<section className='h-[300px] w-[400px] bg-[yellow] mt-3'><img src="watch.jpg" alt="" className='h-[300px] w-[400px]'/><p><h1>Found at the gate on 12/08/25</h1></p></section>
<section className='h-[300px] w-[400px] bg-[yellow] mt-3 mr-3 '><img src="wallet.jpg" alt="" className='h-[300px] w-[400px]' /><p><h1>Found at English Department on 11/08/25</h1></p></section>
<section className='h-[300px] w-[400px] bg-[yellow]  '><img src="phone.jpg" alt="" className='h-[300px] w-[400px]'/><p><h1>Found in the Music Room on 11/08/25</h1></p></section>
<section className='h-[300px] w-[400px] bg-[yellow]'><img src="charger.jpg" alt="" className='h-[300px] w-[400px]'/><p><h1>Found at Sport Center on 11/08/25</h1></p></section>
<section className='h-[300px] w-[400px] bg-[yellow] mr-3'><img src="glases.webp" alt="" className='h-[300px] w-[400px]'/><p><h1>Found at the Deans Office on 11/08/25</h1></p></section>


    </div>
  )
}

export default Lostitems