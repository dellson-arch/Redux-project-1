import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { useForm } from "react-hook-form";
import { asyncdeleteproduct, asyncupdateproduct } from "../../store/actions/productActions";

const ProductDetails = () => {
  const {id} = useParams();
  const {productsReducer: {products}, usersReducer : {user}} = useSelector((state)=>state)
  const product = products?.find((product)=>product.id == id)
  console.log(product , user)



  const{register , handleSubmit , reset} = useForm({
    defaultValues : {
      image : product?.image,
      title : product?.title,
      price : product?.price,
      category : product?.category,
      description : product?.description
      
    }
  })
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const UpdateProductHandler = (product)=>{
       dispatch( asyncupdateproduct(id , product))
    }

    const DeleteHandler = ()=>{
      dispatch(asyncdeleteproduct(id))
      navigate('/products')
    }
  return product ?(
    <>
    <div className="w-full flex">
      <img className="w-1/2 h-1/2 object-cover" src={product.image} alt="" />
      <div className=" px-3 w-1/2 h-1/2">
        <h1 className=" font-thin text-5xl">{product.title}</h1>
        <h2 className="mb-5 text-2xl text-green-400">${product.price}</h2>
        <p className="mb-5">{product.description}</p>
        <button>Add to Cart</button>
      </div>
    </div>
    <hr />
    {/* user && user?.isAdmin this line means you can't edit or delete if you are not the admin inside the form */}
    { user && user?.isAdmin &&  <form onSubmit={handleSubmit(UpdateProductHandler)}className="w-full flex flex-col  justify-start items-start"> 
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
       <button className="mt-5 px-4 bg-blue-500 rounded">Update Product </button>

        <button type="button" onClick={DeleteHandler}className="mt-5 px-4 bg-red-500 rounded">Delete Product </button>
    </form> }
    
    </>
  ): "loading ...."
} 

export default ProductDetails
