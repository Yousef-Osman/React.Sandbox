import { z } from 'zod';
import type { OrderItemSchema } from '../schemas/OrderItemSchema';

export type OrderItem = z.infer<typeof OrderItemSchema>;