import axios from "axios";

export const createProductsAPI=()=>{

return async () =>
{
return await productsapi();
}
}

export const productsapi = async () => {
  try {
    const response = await axios.get(
      "https://dummyjson.com/products"
    );
    // console.log("Products API Response 👉", response.data);
    return response.data;
  } catch (error) 
{
    console.error("Products API Error:", error);
    throw error;
  }
};