import { useState,useEffect } from "react";
import { useProductsService } from "../Common/Postlogin/productsservices";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../../../src/Frontendapp/redux/productsreducer";
import { setCartItems } from "../../../src/Frontendapp/redux/Cartreducer";

export const useProducts=(()=>{
  const dispatch = useDispatch();

    const {getProductsAPI}=useProductsService();

  const products = useSelector((state) => state.products.products)||[];

useEffect(()=>{
getProductsAPI()
.then((response)=>{
    dispatch(setProducts(response.products));
})
.catch(()=>{
    console.log('error in success')
})
},[dispatch])

  const handleAddToCart = (product) => {
    dispatch(setCartItems(product));
  };

    return {
products,
handleAddToCart
    }
})
