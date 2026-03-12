import axios from "axios"

function Header() {
    const BASE_URL = `https://fakestoreapi.com/products`

    async function addProduct() {
        const title = prompt("title kiriting:")
        const description = prompt("description kiriting:")
        const imageUrl = prompt("image url kiriting:")
        const price = prompt("price kiriting:")

        const data = {
            title,
            description,
            image: imageUrl,
            price,
            category: "Men's clothing"
        }

        const res = await axios.post(BASE_URL, data)
        console.log(res)
    }

  return (
    <div className="max-w-[1300px] my-[20px] m-auto flex justify-between items-center">
      <h1 className="font-bold text-3xl text-green-400">
        Xusan's Product Project
      </h1>
      <div>
        <button
          onClick={() => addProduct()}
          className="bg-green-400 cursor-pointer border rounded py-[5px] text-white px-[15px]"
        >
          Add New Product
        </button>
      </div>
    </div>
  );
}

export default Header;
