//ab product create ho gya ab iske kuch actions toh honge isliye product actions banane padenge

import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import {useForm} from "react-hook-form"
import {nanoid} from "nanoid"
import { asynccreateproduct } from "../../store/actions/productActions"
const CreateProduct = () => {
   const{register , handleSubmit , reset} = useForm()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const CreateProductHandler = (product)=>{
        product.id = nanoid()
        console.log(product)
        dispatch( asynccreateproduct(product))
        navigate('/products')
    }
  return (
    <form onSubmit={handleSubmit(CreateProductHandler)}className="flex flex-col w-1/2  justify-start items-start">
        <input 
      {...register("image")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="url"
      placeholder="image url"
       />
      <input 
      {...register("title")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="text"
      placeholder="title "
       />
         <input 
      {...register("price")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="price"
      placeholder="0.00"
       />
         <textarea
      {...register("description")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      placeholder="Enter description here...">
      </textarea>

       <input 
      {...register("category")}
      className="mb-3 outline-0 border-b p-2 text-3xl"
      type="text"
      placeholder="category name"
       /> 
       <button className="mt-5 px-4 bg-blue-500 rounded">Create Product </button>
    </form>
  )
}

export default CreateProduct
