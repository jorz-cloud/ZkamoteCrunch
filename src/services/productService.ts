
import { supabase } from "../lib/supabase";
import type { Product } from "../types";

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to load products:", error.message);
    throw error;
  }

  return (data ?? []).map((product) => ({
    id: product.id,
    name: product.name,
    flavor: product.flavor,
    price: Number(product.price),
    weight: `${product.weight_grams}g`,
    image: product.image_url ?? "",
    description: product.description ?? "",
    stock: product.stock,
  }));
}
