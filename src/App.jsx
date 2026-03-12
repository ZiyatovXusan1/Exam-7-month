import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Categories from "./components/Categories";
import Header from "./components/Header";

function App() {
  return (
    <BrowserRouter clas>
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/categories/:id" element={<Categories />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
