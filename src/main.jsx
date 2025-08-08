import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home'
import Postlostitems from './Postlostitems'
import Founditems from './Founditems'
import About from './About'
import {BrowserRouter, Routes, Route} from 'react-router-dom'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter>
 <Routes>
 
 <Route path='/' element={<Home/>}/>
 <Route path='/Postlostitems' element={<Postlostitems/>}/>
 <Route path='/Founditems' element={<Founditems/>}/>
 <Route path='/About/' element={<About/>}/>
 
  
  
  </Routes>  
 
   
   </BrowserRouter>

  </StrictMode>,
)
