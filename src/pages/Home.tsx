
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { getProducts } from "../services/productService";
import type { Product } from "../types";

export default function Home() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
          setError("");
        }
      } catch (err) {
        console.error("Product loading error:", err);

        if (isMounted) {
          setError("Unable to load products. Please try again later.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((product) => product.flavor === filter);

  const filters = ["All", "Original", "Cheese", "Spicy", "Sweet"];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-amber-950 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <p className="uppercase tracking-widest text-sm font-bold">
            Filipino favorite snack
          </p>

          <h1 className="text-4xl md:text-6xl font-black max-w-2xl mt-5 leading-tight">
            Crispy Goodness in Every Bite!
          </h1>

          <p className="mt-5 text-lg max-w-xl text-amber-100">
            Experience the delicious crunch of Kamote Chips.
            Freshly packed and perfect for every occasion.
          </p>

          <a
            href="#products"
            className="inline-block mt-8 bg-white text-amber-900 font-bold px-8 py-3 rounded-xl hover:bg-amber-100"
          >
            Shop Now →
          </a>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          ["🥔", "Delicious Kamote", "A tasty Filipino snack"],
          ["📦", "100g Packaging", "Convenient snack packs"],
          ["🚚", "Retail & Wholesale", "Orders for everyone"],
        ].map(([icon, title, description]) => (
          <div
            key={title}
            className="bg-white rounded-xl p-5 shadow-sm text-center"
          >
            <div className="text-3xl">{icon}</div>
            <h3 className="font-bold mt-2">{title}</h3>
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          </div>
        ))}
      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-6 py-14"
      >
        <div className="text-center mb-10">
          <p className="text-amber-700 uppercase tracking-widest text-sm font-bold">
            Our Collection
          </p>

          <h2 className="text-3xl md:text-4xl font-black text-amber-950 mt-2">
            Discover Our Products
          </h2>

          <p className="text-gray-500 mt-2">
            Find your favorite Kamote Chips flavor.
          </p>
        </div>

        {/* FILTERS */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">
          {filters.map((flavor) => (
            <button
              key={flavor}
              onClick={() => setFilter(flavor)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                filter === flavor
                  ? "bg-amber-800 text-white"
                  : "bg-amber-100 text-amber-900 hover:bg-amber-200"
              }`}
            >
              {flavor}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        {loading ? (
          <p className="text-center text-gray-500 py-10">
            Loading products...
          </p>
        ) : error ? (
          <p className="text-center text-red-600 py-10">{error}</p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No products found in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* WHOLESALE */}
      <section className="bg-amber-100 py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-amber-800 font-bold uppercase text-sm">
            Business Opportunity
          </p>

          <h2 className="text-3xl font-black text-amber-950 mt-3">
            Become a Kamote Crunch Reseller!
          </h2>

          <p className="text-gray-700 mt-4">
            Interested in selling Kamote Crunch?
            Contact us for wholesale orders and reseller opportunities.
          </p>
        </div>
      </section>
    </div>
  );
}
