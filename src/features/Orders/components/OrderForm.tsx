import { useDispatch } from 'react-redux';
import type { Order } from '../types/Order.type';
import type { AppDispatch } from '../../../store';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { OrderSchema } from '../schemas/OrderSchema';
import { createOrder, updateOrder } from '../store/OrderSlice';
import { useState } from 'react';

interface OrderFormProps {
  order?: Order;
  mode: "create" | "update";
  onSuccess?: () => void;
}

const OrderForm = ({ order, mode, onSuccess }: OrderFormProps) => {
  const defaultOrder: Order = {
    userId: "",
    items: [
      {
        productId: "",
        name: "",
        price: 0,
        quantity: 1,
        image: "",
      },
    ],
    totalAmount: 0,
    status: "pending",
    paymentMethod: "card",
    shippingAddress: {
      street: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    }
  }

  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors, isValid }, control, watch } = useForm<Order>({
    resolver: zodResolver(OrderSchema),
    defaultValues: order || defaultOrder
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const items = watch("items");

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  const onFormSubmit = (data: Order) => {
    setLoading(true);
    try {
      const totalAmount = calculateTotal();
      const orderData: Order = { ...data, totalAmount };

      if (mode === "create") {
        dispatch(createOrder(orderData));
      } else if (mode === "update" && order) {
        dispatch(updateOrder(orderData));
      }

      onSuccess?.();
    } finally {
      setLoading(false);
    }
  };

  const onFormClose = () => {

  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}
      className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">
        {mode === "create" ? "Create New Order" : "Update Order"}
      </h2>

      {/* ID */}
      <input {...register("id")} hidden />

      {/* USER */}
      <div>
        <label className="block text-sm font-medium mb-1">User ID</label>
        <input
          {...register("userId")}
          className="w-full border px-3 py-2 rounded"
          placeholder="User ID"
        />
        {errors.userId && (
          <p className="text-red-500 text-xs">{errors.userId.message}</p>
        )}
      </div>

      {/* ITEMS */}
      <div>
        <h3 className="font-medium text-gray-700 mb-2">Order Items</h3>
        {fields.map((field, index) => (
          <div key={field.id} className="border p-4 rounded mb-3 bg-gray-50 relative">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Product Name</label>
                <input {...register(`items.${index}.name` as const)}
                  className="w-full border px-2 py-1 rounded" placeholder="Name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Product ID</label>
                <input {...register(`items.${index}.productId` as const)}
                  className="w-full border px-2 py-1 rounded" placeholder="Product ID" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price</label>
                <input type="number" step="0.01"{...register(`items.${index}.price` as const, { valueAsNumber: true })}
                  className="w-full border px-2 py-1 rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Quantity
                </label>
                <input type="number"{...register(`items.${index}.quantity` as const, { valueAsNumber: true, })}
                  className="w-full border px-2 py-1 rounded" />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Image</label>
                <input {...register(`items.${index}.image` as const)}
                  className="w-full border px-2 py-1 rounded" placeholder="Image URL" />
              </div>
            </div>

            <button type="button" onClick={() => remove(index)}
              className="absolute top-2 right-2 text-red-600 text-sm hover:underline">Remove</button>
          </div>
        ))}

        {/* PAYMENT INFO */}
        <div>
          <label className="block text-sm font-medium mb-1">Payment Method</label>
          <select {...register("paymentMethod")} className="w-full border px-3 py-2 rounded">
            <option value="card">Card</option>
            <option value="paypal">PayPal</option>
            <option value="cod">Cash on Delivery</option>
          </select>
        </div>

        {/* STATUS */}
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select {...register("status")} className="w-full border px-3 py-2 rounded" disabled={mode === "create" ? true : false}>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select {...register("status")} className="w-full border px-3 py-2 rounded">
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* SHIPPING */}
        <div className="border-t pt-4">
          <h3 className="font-medium text-gray-700 mb-2">Shipping Address</h3>
          {(
            [
              "street",
              "city",
              "state",
              "postalCode",
              "country",
            ] as const
          ).map((field) => (
            <div key={field} className="mb-2">
              <input {...register(`shippingAddress.${field}`)} placeholder={field.replace(/([A-Z])/g, " $1")}
                className="w-full border px-3 py-2 rounded" />
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <div className="text-right font-semibold text-gray-800">
          Total: ${calculateTotal().toFixed(2)}
        </div>

        {/* ACTIONS */}
        <div className="flex justify-between items-center pt-4">

          <button type="submit" disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
            {loading ? "Saving..." : mode === "create" ? "Create Order" : "Update Order"}
          </button>

          <button onClick={onFormClose} disabled={!isValid}
            className="bg-gray-200 text-white px-4 py-2 rounded hover:bg-gray-300 disabled:opacity-50">
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}

export default OrderForm