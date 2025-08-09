import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import {asyncupdateusers} from "../store/actions/userActions"
const Products = () => {
  const dispatch = useDispatch()
  const user = useSelector((state)=>state.usersReducer.user);
  const products = useSelector((state)=>state.productsReducer.products )



    const AddtoCartHandler = (product)=>{ 
      const copyuser = {...user , cart:[...user.cart]}
      const x = copyuser.cart.findIndex((c)=> c?.product?.id == product.id)
      if(x == -1){
        copyuser.cart.push({product , quantity : 1})
      }else{
        copyuser.cart[x] =  {
         product,
          quantity : copyuser.cart[x].quantity + 1,
        }
      }
      console.log(copyuser)
     dispatch(asyncupdateusers(copyuser.id , copyuser))
    }

   
   const renderproduct = products.map((product)=>{
    return (
      <div className="w-[31%] mr-3 mb-3 border shadow" key={product.id}>
        <img className = "w-full h-[40vh] object-cover" src={product.image} alt="" />
        <h1>{product.title}</h1>
        <small>{product.description.slice(0,100)}..</small>
        <div className=" pt-3 mt-3 flex justify-between items-center">
          <p>{product.price}</p>
          <button onClick={()=>AddtoCartHandler(product)}>Add to Cart</button>
        </div>
        <Link className=" block m-auto w-1/2" to={`/product/${product.id}`}>More info</Link>
      </div>
    )
   })
  return products.length > 0 ? (
  <div className="  overflow-auto flex flex-wrap">{renderproduct}</div>
) : (
  "Loading..."
)
  
}

export default Products
