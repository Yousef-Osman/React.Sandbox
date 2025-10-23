import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Order } from '../types/Order.type';

const initialOrders: Order[] = [];

const OrderSlice = createSlice({
    name: 'orders',
    initialState: initialOrders,
    reducers: {
        createOrder: (state, action: PayloadAction<Order>) => {
            state.push(action.payload)
         },
        updateOrder: (state, action: PayloadAction<Order>) => {
            const index = state.findIndex((o: Order) => o.id === action.payload.id);

            if(index !== -1)
                state[index] = action.payload;
         },
        deleteOrder: (state, action: PayloadAction<Order>) => {
            return state.filter((o: Order) => o.id !== action.payload.id);
         }
    }
});

export const {createOrder, updateOrder, deleteOrder} = OrderSlice.actions;

export default OrderSlice;
