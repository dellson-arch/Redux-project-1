// redux tool kit se configure store liya hai store ko configure karke reducers pass kar diye hai . Multiple reducers pass karne hote hai combine karne hote hai reducers ko isliye 

import { configureStore } from '@reduxjs/toolkit'
import userSlice from "./reducers/userSlice"
import productSlice from "./reducers/productSlice"
import cartSlice from "./reducers/cartSlice"

export const store = configureStore({
  reducer: {
    productsReducer : productSlice, 
      cartReducer : cartSlice,   
    usersReducer : userSlice //ab isme jo data hai wo data aayega kaha se wo aayega slice se step-1
  }
})


//ab tak store me data kaha se daalenge wo aa gaya ab store ka data kaha ja raha hai wo banana hai

