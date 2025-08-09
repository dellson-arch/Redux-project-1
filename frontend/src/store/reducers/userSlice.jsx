//slice data store karta hai mota moti bhasa me

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user:null,
  loading: true, //iske andar jo bhi data daalenge wo reducers ke action se hote hue jayega
};
const userSlice = createSlice({
  name: "users", //sabse pehle name of the slice
  initialState, //slice ka data kya hai
  reducers: {
    loaduser: (state, action) => {
        state.user = action.payload
          state.loading = false;
    //   console.log(action); // par ye console pe kuch nahi dega because it's not a function it's action and action always dispatches ye call nahi hota 
    },
    removeuser : (state, action)=>{
      state.user = null
      state.loading = false;
    } // step 3 idhar daal dega  //sync actions you cannot call api here it will provide error
  }, //iske andar apan actions daalenge ultimately reducers ke andar data daalne ka kaam actions ka hota hai
});

export const { loaduser , removeuser} = userSlice.actions;
export default userSlice.reducer; //reducer ko store me daalne ke liye mai bolunga























//loadUser : "Bhai jab tu mujhe dispatch karega, main tujhe user ka data de dunga. Jo bhi data tu bhejega action.payload me, main state me daal dunga.
// Loading hata raha hoon, matlab data aa chuka hai."

// remove user : "Bhai logout karwa diya? Theek hai. Main user ka data reset kar diya null pe. Aur loading bhi hata di, matlab safe exit."

