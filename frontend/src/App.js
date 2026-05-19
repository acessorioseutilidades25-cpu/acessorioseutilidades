import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "./components/ui/sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import LGPD from "./pages/LGPD";
import NavbarTest from "./pages/NavbarTest";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="App flex flex-col min-h-screen">
          <Routes>
            {/* Página de teste do navbar - sem navbar padrão */}
            <Route path="/teste-navbar" element={<NavbarTest />} />
            
            {/* Rotas normais com navbar */}
            <Route path="/*" element={
              <>
                <Navbar />
                <Cart />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/produtos" element={<Products />} />
                    <Route path="/produto/:id" element={<ProductDetail />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/sobre" element={<About />} />
                    <Route path="/contato" element={<Contact />} />
                    <Route path="/privacidade" element={<Privacy />} />
                    <Route path="/lgpd" element={<LGPD />} />
                  </Routes>
                </main>
                <Footer />
              </>
            } />
          </Routes>
          <Toaster position="top-right" />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
