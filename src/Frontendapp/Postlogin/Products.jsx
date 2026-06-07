import { useEffect } from 'react';
import {useProducts} from '../../../src/app-ext/Hooks/useProducts';
import { Productlist } from './Productlists';
import { useNavigate } from "react-router-dom";


const Products=(()=>{

const {products}=useProducts();
const navigate = useNavigate();

console.log("response from the products array",products);

return(

<div>
<h1>
    Buy any products here 
</h1>

<Productlist/>

<button
        onClick={() => navigate("/cart")}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          padding: "12px 20px",
          border: "none",
          borderRadius: "25px",
          backgroundColor: "#ff9800",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          fontSize: "16px",
        }}
      >
        🛒 Cart
      </button>

        </div>
    )
}
)

export default Products;