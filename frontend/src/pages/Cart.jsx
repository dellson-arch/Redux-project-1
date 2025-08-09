import { useDispatch, useSelector } from "react-redux";
import { asyncupdateusers } from "../store/actions/userActions";
const Cart = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.usersReducer.user);
  const product = useSelector((state) => state.productsReducer.product);

  const IncreaseQuantityHandler = (index, product) => {
    const copyuser = { ...user, cart: [...user.cart] };

    copyuser.cart[index] = {
      ...copyuser.cart[index],
      quantity: copyuser.cart[index].quantity + 1,
    };

    console.log(copyuser);
    dispatch(asyncupdateusers(copyuser.id, copyuser));
  };

  const DecreaseQuantityHandler = (index, product) => {
    const copyuser = { ...user, cart: [...user.cart] };
    if (user.cart[index].quantity > 1) {
      copyuser.cart[index] = {
       ...copyuser.cart[index],
        quantity: copyuser.cart[index].quantity - 1,
      };
    } else {
       copyuser.cart.splice(index,1) //is index se ek item hata lo
    }

    dispatch(asyncupdateusers(copyuser.id, copyuser));
  };
  const cartItems = (user?.cart || [])
  .filter(c => c && c.product)
  .map((c, index) => {
    return (
      <li
        className="flex items-center justify-between mb-10 bg-gray-700 p-2 rounded"
        key={c.product.id}
      >
        <img
          className="mr-10 w-[7vmax] h-[10vmax] object-cover"
          src={c.product.image}
          alt=""
        />

        <span> {c.product.title}</span>
        <span>{c.product.price}</span>
        <p>
          <button
            onClick={() => DecreaseQuantityHandler(index, c)}
            className="text-xl"
          >
            -
          </button>
          <span className="mx-3 p-3 rounded bg-gray-700"> {c.quantity} </span>
          <button
            onClick={() => IncreaseQuantityHandler(index, c)}
            className="text-lg"
          >
            +
          </button>
        </p>
      </li>
    );
  });
  return <div>{cartItems}</div>;
};

export default Cart;
