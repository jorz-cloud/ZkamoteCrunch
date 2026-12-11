
import { useCart } from "../context/CartContext";

interface NavbarProps {
  currentPage: string;
  navigate: (page: string) => void;
}

export default function Navbar({
  currentPage,
  navigate,
}: NavbarProps) {
  const { cartCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        <button
          onClick={() => navigate("home")}
          className="text-xl md:text-2xl font-black text-amber-800"
        >
          🥔 KAMOTE CRUNCH
        </button>

        <div className="flex items-center gap-3 md:gap-6">

          <button
            onClick={() => navigate("home")}
            className={`text-sm font-semibold ${
              currentPage === "home"
                ? "text-amber-700"
                : "text-gray-600"
            }`}
          >
            Home
          </button>

          <button
            onClick={() => navigate("home")}
            className="hidden sm:block text-sm font-semibold text-gray-600"
          >
            Products
          </button>

          <button
            onClick={() => navigate("cart")}
            className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded-lg text-sm font-bold"
          >
            🛒 Cart ({cartCount})
          </button>

        </div>
      </div>
    </nav>
  );
}
