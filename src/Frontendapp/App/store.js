import { configureStore } from "@reduxjs/toolkit";
import loginreducer from "../redux/loginreducer";
import productsReducer from "../redux/productsreducer";
import Cartreducer from '../redux/Cartreducer'

export const store = configureStore({
  reducer: {
    login: loginreducer,
    products: productsReducer,
    cart:Cartreducer
  },
});

