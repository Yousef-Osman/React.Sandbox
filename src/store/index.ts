import { configureStore } from '@reduxjs/toolkit';
import ProductsSlice from '../features/products/store/ProductsSlice';
import OrderSlice from '../features/Orders/store/OrderSlice';

export const store = configureStore({
  reducer: {
    products: ProductsSlice.reducer,
    orders: OrderSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;