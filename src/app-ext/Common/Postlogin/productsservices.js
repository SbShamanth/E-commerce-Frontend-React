import { createProductsAPI } from "./Products/getproducts";

export const useProductsService = () => {

  const getProductsAPI = createProductsAPI();

  return {
    getProductsAPI,
  };
};