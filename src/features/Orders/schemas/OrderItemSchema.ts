import { z } from 'zod';

export const OrderItemSchema = z.object({
    productId: z.string(),
    name: z.string().min(1, "Product name is required"),
    price: z.number().nonnegative(),
    quantity: z.number().int().positive(),
    image: z.url(),
});
