import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"
import { store } from './store/Store'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
     <Provider store={store}>
         <App />
     </Provider>
    </BrowserRouter>
)




// "Bhai poore App ko Browser ke routing me lapeta, uske andar Redux ka power diya.
// Ab App.jsx aur uske andar jitne bhi components hain — sab store se data le sakte hain using useSelector, aur action fire kar sakte hain using dispatch."