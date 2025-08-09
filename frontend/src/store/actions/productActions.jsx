// //API ko call karenge backend se data layenge 
import axios from "../../api/axiosconfig"
import { loadproduct } from "../reducers/productSlice"


//yeh humesa API call karega product ko call karne ke liye . loadProduct kya karega product ko load karega
export const asyncloadproducts = ()=>async(dispatch , getState)=>{
     try{
      const{data} = await axios.get("/products")
    //   console.log(data)
      dispatch(loadproduct(data))
    }catch(error){
        console.log(error)
    }
}
export const asynccreateproduct = (product)=>async(dispatch , getState)=>{
    try{
     await axios.post("/products" , product)
     dispatch(asyncloadproducts())
    }catch(error){
        console.log(error)
    }
}

export const asyncupdateproduct = (id , product)=>async(dispatch , getState)=>{
    try{
     await axios.patch("/products/" + id , product) //"/products/" + product.id is jagah par jana hai aur is data ko patch kar dena hai ---> product  
     dispatch(asyncloadproducts())
    }catch(error){
        console.log(error)
    }
}

export const asyncdeleteproduct = (id)=>async(dispatch , getState)=>{
    try{
     await axios.delete("/products/" + id)   
     dispatch(asyncloadproducts())
    }catch(error){
        console.log(error)
    }
}