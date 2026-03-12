function Header() {

  return (
      <div className="max-w-[1300px] my-[20px] m-auto flex justify-between items-center">
        <h1 className="font-bold text-3xl text-green-400">Xusan's Product Project</h1>
        <div>
          <button className="bg-green-400 border rounded py-[5px] text-white px-[15px]">
            Add New Product
          </button>
        </div>
      </div>
  );
}

export default Header;
