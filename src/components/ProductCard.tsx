
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">

      <div className="h-48 bg-amber-100 flex items-center justify-center text-7xl">
        {product.image}
      </div>

      <div className="p-5">
        <p className="text-xs text-amber-700 font-bold uppercase">
          {product.flavor}
        </p>

        <h3 className="font-bold text-lg mt-2">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-5">
          <div>
            <p className="text-2xl font-black text-amber-800">
              ₱{product.price}
            </p>
            <p className="text-xs text-gray-500">
              {product.weight}
            </p>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800"
          >
            Add +
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
