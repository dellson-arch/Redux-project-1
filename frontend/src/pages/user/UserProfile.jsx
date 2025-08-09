import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { asyncdeleteuser, asynclogoutuser, asyncupdateusers } from "../../store/actions/userActions"

const UserProfile = () => {
    const { usersReducer : {user}} = useSelector((state)=>state)
  
    const{register , handleSubmit , reset} = useForm({
      defaultValues : {
        username  : user?.username ,
        email : user?.email,
        password : user?.password
        
      }
    })
      const dispatch = useDispatch()
      const navigate = useNavigate()
  
      const UpdateUserHandler = (user)=>{
        console.log(user)
         dispatch( asyncupdateusers(user.id , user))
      }
  
       const LOgoutuserHandler = ()=>{
        dispatch(asynclogoutuser(user.id))
        navigate('/login')
      }
      
      const DeleteHandler = ()=>{
        dispatch(asyncdeleteuser(user.id))
        navigate('/login')
      }
  return user ? (
    <div>
      <h1 className="font-thin text-5xl text-gray-700">{user.username}</h1>
      <h1 className="font-thin text-xl text-gray-600">{user.email}</h1>

      <hr className="my-10"/>
      <form onSubmit={handleSubmit(UpdateUserHandler)}className="w-full flex flex-col  justify-start items-start"> 
        <input 
      {...register("username")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="text"
      placeholder="jonh-Doe"
       />
      <input 
      {...register("email")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="text"
      placeholder="john@Doe.com"
       />
         <input 
      {...register("password")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="password"
      placeholder="*****"
       />
       <button className="mt-5 px-4 bg-blue-500 rounded">Update user</button>

      <button type="button" onClick={LOgoutuserHandler}className="mt-5 px-4 bg-red-500 rounded">Logout user</button>
        <button type="button" onClick={DeleteHandler}className="mt-5 px-4 bg-red-600 rounded">Delete user</button>
    </form>
    </div>
  ) : "Loading..."
}

export default UserProfile
