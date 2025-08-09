import { useEffect } from 'react'
import Nav from './components/Nav'
import Mainroutes from './routes/Mainroutes'
import { useDispatch } from 'react-redux'
import { asynccurrentuser } from './store/actions/userActions'
import { asyncloadproducts } from './store/actions/productActions'


const App = () => {
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(asyncloadproducts())
    dispatch(asynccurrentuser())                  
  },[])
  return (
    <div className=' overflow-auto px-[10%] text-white font-thin w-screen h-screen bg-gray-800'>
      <Nav/>
      <Mainroutes/>
    </div>
  )
}

export default App
