import { z } from 'zod';
import type { AddressSchema } from '../schemas/AddressSchema';

export type Address = z.infer<typeof AddressSchema>;