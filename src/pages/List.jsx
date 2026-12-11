import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";

const SAMPLE_PRODUCTS = [
  // ================= MEN (9 Items) =================
  {
    _id: "men-1",
    name: "Classic Cotton Crew T-Shirt",
    category: "Men",
    subCategory: "Topwear",
    price: 29,
    sizes: ["S", "M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-2",
    name: "Everyday Denim Jacket",
    category: "Men",
    subCategory: "Winterwear",
    price: 78,
    sizes: ["M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-3",
    name: "Slim Fit Casual Oxford Shirt",
    category: "Men",
    subCategory: "Topwear",
    price: 42,
    sizes: ["S", "M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-4",
    name: "Charcoal Fleece Pullover Hoodie",
    category: "Men",
    subCategory: "Winterwear",
    price: 54,
    sizes: ["M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-5",
    name: "Tailored Chino Trousers",
    category: "Men",
    subCategory: "Bottomwear",
    price: 49,
    sizes: ["M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-6",
    name: "Striped Summer Polo Shirt",
    category: "Men",
    subCategory: "Topwear",
    price: 34,
    sizes: ["S", "M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-7",
    name: "Quilted Bomber Winter Jacket",
    category: "Men",
    subCategory: "Winterwear",
    price: 89,
    sizes: ["M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-8",
    name: "Relaxed Fit Utility Cargo Pants",
    category: "Men",
    subCategory: "Bottomwear",
    price: 56,
    sizes: ["M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1517438476312-105ce1c24e80?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "men-9",
    name: "Essential Ribbed Tank Top",
    category: "Men",
    subCategory: "Topwear",
    price: 22,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80",
    ],
  },

  // ================= WOMEN (9 Items) =================
  {
    _id: "women-1",
    name: "Relaxed Linen Summer Shirt",
    category: "Women",
    subCategory: "Topwear",
    price: 45,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-2",
    name: "Minimalist Pleated Midi Dress",
    category: "Women",
    subCategory: "Topwear",
    price: 64,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-3",
    name: "Cozy Knit Cardigan Sweater",
    category: "Women",
    subCategory: "Winterwear",
    price: 58,
    sizes: ["S", "M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-4",
    name: "High-Waisted Wide Leg Trousers",
    category: "Women",
    subCategory: "Bottomwear",
    price: 52,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-5",
    name: "Floral Wrap Blouse",
    category: "Women",
    subCategory: "Topwear",
    price: 39,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1564257631407-4deb25f9c8e7?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-6",
    name: "Belted Wool Trench Coat",
    category: "Women",
    subCategory: "Winterwear",
    price: 110,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-7",
    name: "Soft Jersey Lounge Set",
    category: "Women",
    subCategory: "Topwear",
    price: 48,
    sizes: ["S", "M", "L", "XL"],
    image: [
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-8",
    name: "Classic Blue Straight Jeans",
    category: "Women",
    subCategory: "Bottomwear",
    price: 55,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "women-9",
    name: "Turtleneck Ribbed Top",
    category: "Women",
    subCategory: "Winterwear",
    price: 35,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80",
    ],
  },

  // ================= KIDS (7 Items) =================
  {
    _id: "kids-1",
    name: "Kids Printed Hoodie Set",
    category: "Kids",
    subCategory: "Winterwear",
    price: 36,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "kids-2",
    name: "Kids Sunny Cotton Tee",
    category: "Kids",
    subCategory: "Topwear",
    price: 20,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "kids-3",
    name: "Kids Denim Overalls",
    category: "Kids",
    subCategory: "Bottomwear",
    price: 38,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "kids-4",
    name: "Kids Striped Knit Sweater",
    category: "Kids",
    subCategory: "Winterwear",
    price: 32,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "kids-5",
    name: "Kids Pastel Party Dress",
    category: "Kids",
    subCategory: "Topwear",
    price: 40,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "kids-6",
    name: "Kids Active Joggers",
    category: "Kids",
    subCategory: "Bottomwear",
    price: 25,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    _id: "kids-7",
    name: "Kids Hooded Puffer Jacket",
    category: "Kids",
    subCategory: "Winterwear",
    price: 49,
    sizes: ["S", "M", "L"],
    image: [
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
    ],
  },
];

const List = ({ token, backendUrl }) => {
  const [list, setList] = useState(SAMPLE_PRODUCTS);

  const fetchList = useCallback(async () => {
    if (!backendUrl) {
      setList(SAMPLE_PRODUCTS);
      return;
    }

    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (
        response.data?.success &&
        Array.isArray(response.data.products) &&
        response.data.products.length > 0
      ) {
        setList([...response.data.products].reverse());
      } else {
        setList(SAMPLE_PRODUCTS);
      }
    } catch {
      setList(SAMPLE_PRODUCTS);
    }
  }, [backendUrl]);

  const removeProduct = async (id) => {
    if (String(id).startsWith("men-") || String(id).startsWith("women-") || String(id).startsWith("kids-")) {
      setList((prev) => prev.filter((item) => item._id !== id));
      return;
    }

    try {
      const response = await axios.post(
        `${backendUrl}/api/product/remove`,
        { id },
        { headers: { token } }
      );
      if (response.data?.success) {
        await fetchList();
      } else {
        alert(response.data?.message || "Could not remove product");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  return (
    <div>
      <p className="mb-3 font-semibold text-lg">All Products List ({list.length})</p>
      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-2 px-3 border bg-gray-100 text-sm font-semibold">
          <span>Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Price</span>
          <span className="text-center">Action</span>
        </div>

        {list.map((item) => {
          const imgSrc = Array.isArray(item.image) ? item.image[0] : item.image;
          return (
            <div
              key={item._id}
              className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-2 px-3 border bg-white text-sm"
            >
              <img
                className="w-12 h-12 object-cover rounded border"
                src={imgSrc}
                alt={item.name}
              />
              <p className="font-medium">{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>
              <button
                type="button"
                onClick={() => removeProduct(item._id)}
                className="text-right md:text-center cursor-pointer text-red-600 font-semibold"
              >
                X
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;