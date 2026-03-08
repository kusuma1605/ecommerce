import {BrowserRouter,Routes,Route} from "react-router-dom";
import {useState} from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import "./App.css";

function App(){

const [cart,setCart] = useState([]);

const addToCart = (product)=>{
setCart([...cart,product])
}

return(

<BrowserRouter>

<Navbar cart={cart}/>

<Routes>

<Route path="/" element={<Home addToCart={addToCart}/>}/>
<Route path="/cart" element={<Cart cart={cart}/>}/>
<Route path="/checkout" element={<Checkout/>}/>

</Routes>

</BrowserRouter>

)

}

export default App;