import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/Product.type";

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 79.99,
    stock: 45,
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.'
  },
  {
    id: '2',
    name: 'Smart Watch',
    category: 'Electronics',
    price: 199.99,
    stock: 23,
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and GPS.'
  },
  {
    id: '3',
    name: 'Yoga Mat',
    category: 'Sports',
    price: 29.99,
    stock: 100,
    description: 'Premium eco-friendly yoga mat with excellent grip and cushioning for all yoga styles.'
  },
  {
    id: '4',
    name: 'Coffee Maker',
    category: 'Home & Kitchen',
    price: 89.99,
    stock: 34,
    description: 'Programmable coffee maker with thermal carafe and auto-brew feature.'
  },
  {
    id: '5',
    name: 'Running Shoes',
    category: 'Sports',
    price: 129.99,
    stock: 56,
    description: 'Lightweight running shoes with superior cushioning and breathable mesh upper.'
  }
];

const productsSlice = createSlice({
  name: 'products',
  initialState: initialProducts,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.push(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.findIndex((p:Product) => p.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      return state.filter(p => p.id !== action.payload);
    }
  }
});

export const { addProduct, updateProduct, deleteProduct } = productsSlice.actions;

export default productsSlice;
