import React, { useState } from "react";
import axios from "axios";

const Add = ({ token, backendUrl }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState(["M", "L"]);
  const [image1, setImage1] = useState(null);

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
    );
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));
      if (image1) formData.append("image1", image1);

      const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
        headers: { token },
      });

      if (response.data.success) {
        setName("");
        setDescription("");
        setPrice("");
        setImage1(null);
        alert("Product added");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-3">
      <div>
        <p className="mb-2 font-medium">Upload Image</p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage1(e.target.files[0] || null)}
          className="text-sm"
        />
      </div>

      <div className="w-full max-w-lg">
        <p className="mb-2 font-medium">Product Name</p>
        <input
          type="text"
          placeholder="Type here"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div className="w-full max-w-lg">
        <p className="mb-2 font-medium">Product Description</p>
        <textarea
          placeholder="Write content here"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div className="flex flex-wrap gap-4 w-full max-w-lg">
        <div>
          <p className="mb-2 font-medium">Category</p>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded bg-white"
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className="mb-2 font-medium">Sub Category</p>
          <select
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded bg-white"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div>
          <p className="mb-2 font-medium">Price</p>
          <input
            type="number"
            placeholder="25"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-28 px-3 py-2 border border-gray-300 rounded"
          />
        </div>
      </div>

      <div>
        <p className="mb-2 font-medium">Product Sizes</p>
        <div className="flex gap-2">
          {["S", "M", "L", "XL", "XXL"].map((size) => (
            <button
              type="button"
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-3 py-1 border cursor-pointer ${
                sizes.includes(size) ? "bg-pink-100 border-pink-500" : "bg-gray-100"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 mt-2 cursor-pointer">
        <input
          type="checkbox"
          checked={bestseller}
          onChange={() => setBestseller((prev) => !prev)}
        />
        <span>Add to Bestseller</span>
      </label>

      <button
        type="submit"
        className="w-28 py-2.5 mt-3 bg-black text-white rounded cursor-pointer"
      >
        ADD
      </button>
    </form>
  );
};

export default Add;