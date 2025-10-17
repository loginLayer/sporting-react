import './App.css'
import { Header } from "./components/Header/Header"
import { Footer } from "./components/Footer/Footer"
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer"
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { CartProvider } from "./context/CartContext/CartProvider"
import { CartView } from "./components/Cart/CartView"


function App() {

  return (
    <>
      <BrowserRouter>
        <CartProvider>
          <div>     
            <Header />
            <Routes>
              <Route path="/" element={<ItemListContainer />} />
              <Route path="/detail/:id" element={<ItemDetailContainer />} />
              <Route path="/category/:categoryId" element={<ItemListContainer />} /> 
              <Route path="/cart" element={<CartView />} />
            </Routes>
            <Footer />
          </div>
        </CartProvider>
      </BrowserRouter>
    </>
  )
};

export default App 
