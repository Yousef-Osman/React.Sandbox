import type z from "zod";
import type { ProductSchema } from "../schemas/ProductSchema";

export type Product = z.infer<typeof ProductSchema> & { id: string };