import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Header from "./components/Header";
import ProductDetails from "./components/ProductDetails";

function App() {
  return (
    <BrowserRouter clas>
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/productDetails/:id" element={<ProductDetails />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
