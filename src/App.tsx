

import './App.css'
import MainLayout from './components/mainLayout/mainLayout'
import Home from './pages/home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Services from './pages/services'
import WhatsAppButton from './components/common/whatsapp'
import Contact from './pages/contact'
import About from './pages/about'
import PhoneBtn from './components/common/phone'
import Resources from './pages/resources'
function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/about' element={<About/>}></Route>
            <Route path='/services' element={<Services/>}></Route>
            <Route path='/contact' element={<Contact/>}></Route>
            <Route path='/resources' element={<Resources/>}></Route>
          </Route>
        </Routes>
        <WhatsAppButton></WhatsAppButton>
        <PhoneBtn></PhoneBtn>
      </BrowserRouter>
    </>
  )
}

export default App
