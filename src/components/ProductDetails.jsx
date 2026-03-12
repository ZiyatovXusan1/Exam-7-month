import axios from "axios";
import React, { useEffect, useState } from "react";
import { Mosaic } from "react-loading-indicators";
import { Link, useNavigate, useParams } from "react-router-dom";
import backToProductsImg from '../back.png'

function ProductDetails() {
  const { id } = useParams();
  const [clickedProduct, setClickedProduct] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchClickedProduct = async () => {
      const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setClickedProduct(res.data);
      setIsLoading(false);
    };
    fetchClickedProduct();
  }, [id]);
  const deleteProduct = async () => {
    await axios.delete(`https://fakestoreapi.com/products/${id}`);
    navigate("/");
  };
  if (isLoading) {
    return (
      <div className="flex justify-center h-screen text-5xl text-red-500">
        Loading...
        <Mosaic color="#32cd32" size="medium" text="" textColor="" />
      </div>
    );
  }
  return (
    <div className="max-w-[1300px] m-auto">
      <Link to="/">
        <h1 className=" mt-3 text-4xl text-red-600 font-bold pb-[10px]">
          <img src={backToProductsImg} alt="" className="inline"/>
          Back to products
        </h1>
      </Link>
      <div className="max-w-[1300px] m-auto grid grid-cols-4 gap-[15px]">
        <div className="border rounded-tl-[10px] w-full rounded-tr-[10px] rounded-[10px]">
          <img src={clickedProduct.image} alt="" className="w-full h-[400px]" />
          <div className="p-4 h-[150px] flex flex-col justify-between">
            <h1>{clickedProduct.title}</h1>
            <p>Price: ${clickedProduct.price}</p>
            <Link to={`/categories/${clickedProduct.id}`}>
              <button className="border rounded-[10px] bg-transparent text-center w-full py-1">
                View Product
              </button>
            </Link>
          </div>
          <div className="px-4 flex justify-between pb-[10px]">
            <button className="bg-green-600 text-white border rounded py-[3px] px-[20px]">
              Edit
            </button>
            <button
              onClick={deleteProduct}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
