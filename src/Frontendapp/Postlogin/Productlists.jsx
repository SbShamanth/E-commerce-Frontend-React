import { useEffect, useState } from "react";
import { useProducts } from "../../app-ext/Hooks/useProducts";


export const Productlist=(()=>{

const {products,handleAddToCart}=useProducts();
const [searchprod,setsearchprod]=useState('');
const [debouncedSearch,setdebouncesearch]=useState('');




  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

    useEffect(() => {
    const timer = setTimeout(() => {
      setdebouncesearch(searchprod);
    }, 5000);

    return () => clearTimeout(timer);
  }, [searchprod]);

console.log("serahcbar input",searchprod);
return(
  <div>
    <input
    name="search_bar"
    placeholder="search products" 
    value={searchprod}
    onChange={(e) => setsearchprod(e.target.value)}
    />

<div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {filteredProducts.map((product) => (
        <div
          key={product.id}
          style={{
            width: "250px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px",
          }}
        >
          {/* Image */}
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{ width: "100%", height: "150px", objectFit: "cover" }}
          />

          {/* Title */}
          <h3 style={{ fontSize: "16px" }}>{product.title}</h3>

          {/* Brand */}
          <p style={{ color: "gray" }}>{product.brand}</p>

          {/* Price */}
          <p>
            💰 ₹{product.price}{" "}
            <span style={{ color: "green" }}>
              (-{product.discountPercentage}%)
            </span>
          </p>

          {/* Rating */}
          <p>⭐ {product.rating}</p>

          {/* Stock */}
          <p style={{ fontSize: "12px" }}>
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>

        <div>
<button onClick={()=>handleAddToCart(product)}>
Add to cart            
     </button>
        </div>
        </div>
      ))}
    </div>
      </div>
    )
})
