import React from 'react'
import SideBar from './components/SideBar'
import { Route,Routes } from 'react-router-dom'
import ChatBox from './components/ChatBox'
import Credits from './pages/Credits'
import Community from './pages/Community'
const App = () =>
{
  return(
    <>
    <div >
<div className = "flex h-screen w-screen">
  <SideBar/>
  <Routes>
  <Route path = '/' element ={<ChatBox/>}/>
  <Route path = '/credits' element ={<Credits/>}/>
  <Route path = '/Community' element ={<Community/>}/>

  </Routes>
 
</div>
    </div>

    </>
  )
}
export default App