import { Routes, Route } from "react-router-dom";
import Products from "../pages/Products";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import Register from "../pages/Register";
import CreateProduct from "../pages/admin/CreateProduct";
import ProductDetails from "../pages/admin/ProductDetails";
import UserProfile from "../pages/user/UserProfile";
import PageNotFound from "../pages/PageNotFound";
import AuthWrapper from "./AuthWrapper";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { loaduser } from "../store/reducers/userSlice";

const Mainroutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      dispatch(loaduser(JSON.parse(storedUser)));
    }
  }, []);
  const { user } = useSelector((state) => state.usersReducer);
  return (
    <Routes>
      <Route path="/" element={<Products />} />

      <Route path="/Login" element={<Login />} />
      <Route path="/Register" element={<Register />} />

      <Route
        path="/admin/create-product"
        element={
          <AuthWrapper>
            <CreateProduct />
          </AuthWrapper>
        }
      />
      <Route
        path="/admin/user-profile"
        element={
          <AuthWrapper>
            <UserProfile />
          </AuthWrapper>
        }
      />
      <Route
        path="/product/:id"
        element={
          <AuthWrapper>
            <ProductDetails />
          </AuthWrapper>
        }
      />

       <Route
        path="/cart"
        element={
          <AuthWrapper>
            <Cart />
          </AuthWrapper>
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Mainroutes;
