import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { PackageSearch } from "lucide-react";
import { Mosaic } from "react-loading-indicators";
import Modal from "./components/Modal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Home() {
  const [products, setProduct] = useState([]);
  const [searchProduct, setSearchProduct] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [editProduct, setEditProduct] = useState(null);
  const [formData, setFormData] = useState({
      title: "",
      price: "",
      image: "",
    });
    useEffect(() => {
      const fetchProducts = async () => {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProduct(res.data);
        setIsLoading(false);
      };
  
      fetchProducts();
    }, []);
    const openEditModal = (product) => {
    setEditProduct(product);

    setFormData({
      title: product.title,
      price: product.price,
      image: product.image,
    });

    setShowModal(true);
  };
  const handleSave = async () => {
      await axios.put(`https://fakestoreapi.com/products/${editProduct.id}`,
    formData
  );
    const updatedProducts = products.map((item) => {
      if (item.id === editProduct.id) {
        return {
          ...item,
          ...formData,
        };
      }
      return item;
    });
    
    toast.success("Product edited successfully");
    setProduct(updatedProducts);
    setShowModal(false);
  };
  
  const deleteProduct = async (id) => {
    await axios.delete(`https://fakestoreapi.com/products/${id}`);

    setProduct(products.filter((product) => product.id !== id));
    toast.error("Product deleted!!!");
  };
  if (isLoading) {
    return (
      <div className="flex justify-center h-screen text-5xl text-green-500">
        <h1>Loading</h1>
        <Mosaic color="#32cd32" size="medium" text="" textColor="" />
      </div>
    );
  }
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchProduct.toLowerCase()),
  );

  return (
    <div className="max-w-[1300px] m-auto">
      <input
        value={searchProduct}
        onChange={(e) => setSearchProduct(e.target.value)}
        type="text"
        placeholder="Search Product"
        className="py-[6px] mb-[15px] border rounded px-[10px] w-[700px] text-green-400 focus:border-green-400"
      />
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[3rem] border border-dashed border-gray-200">
          <PackageSearch size={64} className="text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-400">No products found</h3>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-[15px]">
          {filteredProducts.map((product) => (
            <div key={product.id} className="border rounded-[10px] w-full border-green-400">
              <img src={product.image} alt="" className="w-full h-[400px]  rounded-t-[10px]" />

              <div className="p-4 h-[150px] flex flex-col justify-between">
                <h1 className="text-red-500 font-bold"><span className="text-green-400">Title:</span> {product.title}</h1>
                <p className="text-red-500 font-bold"><span className="text-green-400">Price: $</span>{product.price}</p>

                <Link to={`/productDetails/${product.id}`}>
                  <button className="border hover:cursor-pointer bg-red-600 text-green-300 rounded-[10px] w-full py-1">
                    View Product
                  </button>
                </Link>
              </div>

              <div className="px-4 flex justify-between pb-[10px]">
                <button onClick={()=> openEditModal(product)} className="hover:cursor-pointer bg-green-600 text-white rounded py-[3px] px-[20px]">
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(product.id)}
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded hover:cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal
        show={showModal}
        setShow={setShowModal}
        formData={formData}
        setFormData={setFormData}
        handleSave={handleSave}
      />
      ;
      <ToastContainer />
    </div>
  );
}

export default Home;
