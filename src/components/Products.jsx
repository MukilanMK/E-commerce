import React from 'react'
import { products } from '../utils/Api'
import { Link } from 'react-router-dom'

export default function Products({ setCart, cart }) {

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  // ⭐ Render stars function
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const totalStars = 5;

    return (
      <div className="flex text-yellow-500 mt-1">
        {[...Array(fullStars)].map((_, i) => (
          <span key={i}>★</span>
        ))}

        {halfStar && <span>★</span>}

        {[...Array(totalStars - fullStars - (halfStar ? 1 : 0))].map((_, i) => (
          <span key={i} className="text-gray-300">★</span>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Products</h2>

      {/* Product Grid */}
      <div className="flex flex-wrap justify-center gap-8">
        {products.map(p => (
          
          <div 
            key={p.id} 
            className="bg-white p-5 rounded-xl shadow-lg w-[320px] h-[450px] flex flex-col"
          >

            {/* Image */}
            <img 
              src={p.image} 
              alt={p.name} 
              className="h-48 w-full object-contain mb-4"
            />

            {/* Product Name */}
            <h3 className="text-lg font-semibold text-gray-800">
              {p.name}
            </h3>

            {/* Price */}
            <p className="text-blue-600 font-bold">
              ₹{p.price}
            </p>

            {/* Rating */}
            {renderStars(p.rating)}

            {/* Buttons */}
            <div className="mt-auto flex justify-between items-center pt-4">
              <Link 
                to={`/product/${p.id}`} 
                className="text-blue-600 font-medium hover:underline"
              >
                View
              </Link>

              <button 
                onClick={() => addToCart(p)}
                className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              >
                Add to Cart
              </button>
            </div>

          </div>

        ))}
      </div>
    </div>
  );
}
