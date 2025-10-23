import { z } from 'zod';
import { OrderItemSchema } from './OrderItemSchema';
import { AddressSchema } from './AddressSchema';

export const OrderSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  items: z.array(OrderItemSchema),
  totalAmount: z.number().nonnegative(),
  status: z.enum(["pending", "paid", "shipped", "delivered", "cancelled"]),
  paymentMethod: z.enum(["card", "paypal", "cod"]),
  shippingAddress: AddressSchema,
  createdAt: z.iso.datetime().optional(),
  updatedAt: z.iso.datetime().optional()
});
