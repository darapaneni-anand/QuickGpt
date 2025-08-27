import React from 'react'
import { useAppContext } from '../context/AppContext'

const SideBar = () => {
    const {chats,setSelectedchat,theme,setTheme,user}  = useAppContext()
    const[serach ,setSerach] = useState('')
  return (
   <div>

   </div>
  )
}

export default SideBar