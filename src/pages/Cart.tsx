
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

interface Props {
  navigate: (page: string) => void;
}

export default function Cart({ navigate }: Props) {
  const {
    cart,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">

      <h1 className="text-3xl font-black text-amber-950 mb-8">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <div className="text-6xl mb-4">🛒</div>

          <h2 className="text-xl font-bold">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some delicious Kamote Chips!
          </p>

          <button
            onClick={() => navigate("home")}
            className="mt-6 bg-amber-700 text-white px-7 py-3 rounded-lg font-bold"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdate={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">

            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span className="text-gray-500">
                Subtotal
              </span>
              <span className="font-semibold">
                ₱{cartTotal.toLocaleString("en-PH")}
              </span>
            </div>

            <div className="flex justify-between mb-4">
              <span className="text-gray-500">
                Shipping
              </span>
              <span className="text-sm">
                Calculated separately
              </span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between text-xl font-black">
              <span>Total</span>
              <span className="text-amber-800">
                ₱{cartTotal.toLocaleString("en-PH")}
              </span>
            </div>

            <button
              onClick={() => navigate("checkout")}
              className="w-full mt-7 bg-amber-700 hover:bg-amber-800 text-white py-3 rounded-xl font-bold"
            >
              Proceed to Checkout
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
