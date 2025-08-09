import {useForm} from "react-hook-form"
import {nanoid} from "nanoid"
import { Link, useNavigate } from "react-router-dom"
import { asyncregisterusers } from "../store/actions/userActions"
import {useDispatch} from "react-redux"
const Register = () => {
    const{register , handleSubmit , reset} = useForm()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const RegisterHandler = (user)=>{
        user.id = nanoid()
        user.isAdmin = false
        user.cart = []
       dispatch( asyncregisterusers(user))
       navigate('/login')
    }
  return (
    <form onSubmit={handleSubmit(RegisterHandler)}className="flex flex-col w-1/2  justify-start items-start">
      <input 
      {...register("username")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="text"
      placeholder="john-Doe"
       />
         <input 
      {...register("email")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="email"
      placeholder="john@doe.com"
       />
         <input 
      {...register("password")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="Password"
      placeholder="*****"
       />
       <button className="mt-5 px-4 bg-blue-500 rounded">Register user</button>
       <p className="mt-5">Already have an account</p>
       <Link className="text-blue-400" to="/login">Login</Link>
    </form>
  )
}

export default Register
