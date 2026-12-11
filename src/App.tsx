
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import { CartProvider } from "./context/CartContext";

type Page = "home" | "cart" | "checkout";

function Store() {
  const [currentPage, setCurrentPage] =
    useState<Page>("home");

  const navigate = (page: string) => {
    if (
      page === "home" ||
      page === "cart" ||
      page === "checkout"
    ) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf2]">
      <Navbar
        currentPage={currentPage}
        navigate={navigate}
      />

      {currentPage === "home" && <Home />}

      {currentPage === "cart" && (
        <Cart navigate={navigate} />
      )}

      {currentPage === "checkout" && (
        <Checkout navigate={navigate} />
      )}

      <footer className="bg-amber-950 text-white text-center py-9">
        <h2 className="text-xl font-black">
          🥔 KAMOTE CRUNCH
        </h2>

        <p className="text-amber-200 text-sm mt-2">
          Crispy Goodness in Every Bite.
        </p>

        <p className="text-xs text-amber-300 mt-5">
          © 2026 Kamote Crunch. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  );
}
