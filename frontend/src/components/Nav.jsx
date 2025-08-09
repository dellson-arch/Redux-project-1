{/* restriction matlab basically banda login hotoh kya dikhna chahiye and agar login nahi hai toh kya dikhna chahiye is restriction ke upar hum un chizon ko likhenge jo hum chahte hai ki humesa dikhte rahe jaise ki home*/}
import { NavLink } from "react-router-dom"
import { useSelector} from "react-redux"
const Nav = () => {
  const user = useSelector((state)=> state.usersReducer.user)

  return (
    <nav className=" mb-10 flex justify-center items-center gap-x-5 p-5">
      <NavLink to ="/">Home</NavLink>
       {user ? (
        <>
        {user && user?.isAdmin && (<NavLink 
        to ="/admin/create-product">
        create product
        </NavLink>
      )}
         <NavLink to ="/admin/user-profile">settings</NavLink>
           <NavLink to ="/cart">Cart</NavLink>
        </>
        ) : (
        <>
        <NavLink to ="/login">login</NavLink>
        </>
        )}
    </nav>
  )
} 

export default Nav


