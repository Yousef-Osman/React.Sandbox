import { z } from 'zod';

export const AddressSchema = z.object({
    id: z.string().optional(),
    street: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
    country: z.string(),
    isDefault: z.boolean().optional()
});
