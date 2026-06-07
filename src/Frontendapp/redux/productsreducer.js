import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Products: [],
};

const productslice = createSlice({
  name: "product",
  initialState,
  reducers: 
  {
    setProducts: (state, action) => 
    {
      state.products = action.payload; 
    },
  },
});

export const { setProducts } = productslice.actions;

export default productslice.reducer;
