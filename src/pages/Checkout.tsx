
import { useState, type FormEvent } from "react";
import { useCart } from "../context/CartContext";

interface Props {
  navigate: (page: string) => void;
}

export default function Checkout({ navigate }: Props) {
  const { cart, cartTotal, clearCart } = useCart();

  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    address: "",
    orderType: "Retail",
    paymentMethod: "Cash on Delivery",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderReference, setOrderReference] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cart.length === 0) return;

    // Demo only: this does not send an order to a server.
    const reference = `KC-${Date.now().toString().slice(-8)}`;

    setOrderReference(reference);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-xl mx-auto px-5 py-20 text-center">

        <div className="text-7xl mb-5">🎉</div>

        <h1 className="text-3xl font-black text-amber-900">
          Order Prepared!
        </h1>

        <p className="text-gray-600 mt-4">
          Thank you, {customer.fullName}!
        </p>

        <div className="bg-white shadow rounded-xl p-6 mt-7 text-left">
          <p className="text-sm text-gray-500">
            Order reference
          </p>

          <p className="font-black text-xl mt-1">
            {orderReference}
          </p>

          <hr className="my-4" />

          <p>
            <strong>Payment:</strong>{" "}
            {customer.paymentMethod}
          </p>

          <p className="mt-2">
            <strong>Order type:</strong>{" "}
            {customer.orderType}
          </p>
        </div>

        <p className="text-sm text-gray-500 mt-5">
          This is a demo confirmation. No order has been
          transmitted or payment collected.
        </p>

        <button
          onClick={() => navigate("home")}
          className="bg-amber-700 text-white px-7 py-3 rounded-lg font-bold mt-6"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 px-5">
        <h2 className="text-2xl font-bold">
          Your cart is empty.
        </h2>
        <button
          onClick={() => navigate("home")}
          className="mt-5 bg-amber-700 text-white px-6 py-3 rounded-lg"
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-12">

      <h1 className="text-3xl font-black text-amber-950 mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6 space-y-5"
        >
          <h2 className="text-xl font-bold">
            Customer Information
          </h2>

          <div>
            <label className="block text-sm font-semibold">
              Full Name
            </label>
            <input
              required
              value={customer.fullName}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  fullName: e.target.value,
                })
              }
              className="w-full border rounded-lg p-3 mt-2"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold">
              Mobile Number
            </label>
            <input
              required
              type="tel"
              value={customer.phone}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  phone: e.target.value,
                })
              }
              className="w-full border rounded-lg p-3 mt-2"
              placeholder="09XX XXX XXXX"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold">
              Complete Delivery Address
            </label>
            <textarea
              required
              value={customer.address}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  address: e.target.value,
                })
              }
              className="w-full border rounded-lg p-3 mt-2"
              rows={3}
              placeholder="House number, street, barangay, municipality, province"
            />
          </div>

          <hr />

          <h2 className="text-xl font-bold">
            Order Details
          </h2>

          <div>
            <label className="block text-sm font-semibold">
              Order Type
            </label>
            <select
              value={customer.orderType}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  orderType: e.target.value,
                })
              }
              className="w-full border rounded-lg p-3 mt-2"
            >
              <option value="Retail">Retail</option>
              <option value="Wholesale">Wholesale</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold">
              Payment Method
            </label>
            <select
              value={customer.paymentMethod}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  paymentMethod: e.target.value,
                })
              }
              className="w-full border rounded-lg p-3 mt-2"
            >
              <option value="Cash on Delivery">
                Cash on Delivery
              </option>
              <option value="GCash">
                GCash
              </option>
            </select>
          </div>

          {customer.paymentMethod === "GCash" && (
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
              <p className="font-bold text-amber-900">
                GCash Payment
              </p>
              <p className="text-sm text-amber-800 mt-2">
                GCash payment processing will be connected
                in the next development phase. Do not send
                money yet.
              </p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-amber-700 hover:bg-amber-800 text-white py-3 rounded-xl font-bold"
          >
            Prepare My Order
          </button>
        </form>

        <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">
          <h2 className="text-xl font-bold mb-5">
            Order Summary
          </h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-3 mb-4 text-sm"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span className="font-bold">
                ₱{item.price * item.quantity}
              </span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between text-xl font-black">
            <span>Total</span>
            <span className="text-amber-800">
              ₱{cartTotal.toLocaleString("en-PH")}
            </span>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            Shipping fee will be confirmed separately.
          </p>
        </div>

      </div>
    </div>
  );
}
