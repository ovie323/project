import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home'
import Lostitems from './Lostitems'
import Founditems from './Founditems'
import About from './About'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Thankyoupage from './Thankyoupage'
import Contactus from './Contactus'
import Pickup from './Pickup'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter>
 <Routes>
 
 <Route path='/' element={<Home/>}/>
 <Route path='/Lostitems/' element={<Lostitems/>}/>
 <Route path='/Founditems/' element={<Founditems/>}/>
 <Route path='/About/' element={<About/>}/>
  <Route path='/Thankyoupage/' element={<Thankyoupage/>}/>
  <Route path='/Contactus/' element={<Contactus/>}/>
  <Route path='/Pickup/' element={<Pickup/>}/>
 {/* <Route path='/setup' element={<Setup/>}/> */}
 
  
  
  </Routes>  
 
   
   </BrowserRouter>

  </StrictMode>,
)
