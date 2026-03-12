import React from "react";

function Modal({ show, setShow, formData, setFormData, handleSave }) {

  if (!show) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 bg-gray-500/30 flex items-center justify-center">

      <div className="bg-white p-6 rounded w-[400px] shadow-lg text-red-500">

        <h2 className="text-xl font-bold mb-4">Edit Product</h2>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="border rounded active:text-red-500 w-full p-2 mb-2"
          placeholder="Title"
        />

        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="border rounded active:text-red-500 w-full p-2 mb-2"
          placeholder="Price"
        />

        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          className="border rounded active:text-red-500 w-full p-2 mb-4 rounded-tl-[10px] rounded-tr-[10px]"
          placeholder="Image URL"
        />

        <div className="flex justify-end gap-2">

          <button
            onClick={() => setShow(false)}
            className="border px-4 py-1 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-4 py-1 rounded"
          >
            Save
          </button>

        </div>

      </div>

    </div>
  );
}

export default Modal;