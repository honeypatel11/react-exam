
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Signin from './pages/SignIn'
import Signup from './pages/Signup'
import Header from './components/Header'



const App = () => {
  return (
   <BrowserRouter>
   <Header/>
   
   <Routes>
    <Route path='/' element={<Signin/>} />
    <Route path='/sign-up' element={<Signup/>}/>
  
   </Routes>
   </BrowserRouter>

      
  )
}

export default App