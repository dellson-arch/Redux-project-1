// //API ko call karenge backend se data layenge 
import axios from "../../api/axiosconfig"
import { loaduser } from "../reducers/userSlice";
import {removeuser} from "../reducers/userSlice"

export const asynccurrentuser = ()=>async(dispatch , getState)=>{
    try{
    const user = JSON.parse(localStorage.getItem("user"))
    if(user) dispatch(loaduser(user))
    else dispatch(loaduser(null))
    }catch(error){
        dispatch(loaduser(null)); // safely fallback
    console.log(error)
    }
}
export const asynclogoutuser = (user)=>async(dispatch , getState)=>{
    try{
          localStorage.setItem("user" , "")
          dispatch(removeuser())
    }catch(error){
        console.log(error)
    }
}
export const asyncloginuser = (user)=>async(dispatch ,getState)=>{
    try{
          const {data} = await axios.get(`/users?email=${user.email}&password=${user.password}` , user) ///users?email=${user.email}&password=${user.password} kya lana hai and user is kaha se lana hai 
          console.log(data[0]);
          localStorage.setItem("user" , JSON.stringify(data[0]))
    }catch(error){
        console.log(error)
    }
}

export const asyncregisterusers = (user)=>async(dispatch , getState)=>{ // step 2 ye chalega ----> go to userSlice                
    try {

       console.log("current state >>>>" , getState())

        const res = await axios.post('/users' , user) //user is kya daalna hai and users is kidhar daalna hai 
        console.log(res)
        const NewUser = res.data
        dispatch(loaduser(NewUser) )//👉 "Hey! I got some data (i.e., the newly registered user's info), now update the Redux store using this data." // bhai ye bhi toh ek action hai but idhar isko dispatch nahi kar sakte because dispatch only works on react components therefore upar function ke andar function ab uske andar dispatch and getState milega ab dispatch mil gya toh isko dispatch se wrap kar dete hai 
    } catch (error) {
        console.log(error)
    }
}

export const asyncupdateusers = (id , user)=>async(dispatch , getState)=>{              
    try {
      const {data} =  await axios.patch("/users/" + id , user)
    //   console.log("updated user " , data)
         dispatch(loaduser(data));
       localStorage.setItem("user" , JSON.stringify(data))
    } catch (error) {
       console.log("AXIOS ERROR:", error.response?.data || error.message);
    }
}

export const asyncdeleteuser = (id)=>async(dispatch , getState)=>{
    try{
     await axios.delete("/users/" + id)   
     dispatch(asynclogoutuser())
    }catch(error){
        console.log(error)
    }
}