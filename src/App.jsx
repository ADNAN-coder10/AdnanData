import { useState } from 'react' 
import  { Route, Routes } from 'react-router-dom'
import LandingPage from './Components/landingPage.jsx'
import './App.css'
import LoginPage from './Forms/LoginPage.jsx'
import Services from './Components/Services.jsx'
import ReserveForm from './Forms/reserveForm.jsx'
import InCard from './CardsCompo/InCard.jsx'
import FotgotPass from './Forms/fotgotPass.jsx'
import PokemonApi from './CardsCompo/PokemonApi.jsx'
import SlideBarr from './CardsCompo/SlideBarr.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 

<Routes>
  <Route path='slide' element={<SlideBarr/>}></Route>
  <Route path='/pok' element={<PokemonApi/>}></Route>
  <Route path='/b' element={<FotgotPass/>}></Route>
  <Route path='/about' element={<ReserveForm/>}/>
  <Route path='/a' element={<InCard/>}></Route>
  <Route path='/' element={ <LandingPage /> }/>
  <Route path='/login' element = { <LoginPage/>}/>
  <Route path='/shop' element={<Services/>}/>
 </Routes>
    
    </>
  )
}

export default App
