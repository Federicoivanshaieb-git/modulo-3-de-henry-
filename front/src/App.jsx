import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/navbar/Navbar'
import Appointments from './views/appointments/Appointments'
import Home from './views/home/Home'
import Login from './views/login/login'
import Register from './views/register/register'
import Landing from './views/landing/Landing'
import About from './views/about/About'
import Contact from './views/contact/Contact'
import NotFound from'./views/notFound/notfound'
import AppointmentsForm from './views/appointmentsForm/AppointmentsForm'


function App() {
  const location=useLocation();
  const { pathname }=location;
  return (
    <>
      {
        pathname !== "/" && pathname !=="/register" && pathname !=="/login" ? <Navbar/> : null
      }
      
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/appointments' element={<Appointments/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contacto' element={<Contact/>}/>
        <Route path='/appointments' element={<Appointments/>}/>
        <Route path='/appointmentform' element={<AppointmentsForm/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
      
      
      
      
      {/*<Home/>
      <Appointments/>*/}
      
    </>
  )
}

export default App
