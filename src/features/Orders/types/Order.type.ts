import { z } from 'zod';
import type { OrderSchema } from '../schemas/OrderSchema';

export type Order = z.infer<typeof OrderSchema>;