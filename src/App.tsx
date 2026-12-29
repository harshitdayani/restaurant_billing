// src/App.tsx
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { Navbar } from "./components/layout/Navbar";
// import { CartTitleEffect } from "./components/cart/CartTitleEffect"; // optional

// Pages
import { MenuPage } from "./pages/MenuPages";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Optional: reflect cart count in the document title */}
      {/* <CartTitleEffect /> */}

      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Global themed toaster (transparent shell; custom cards render their own theme) */}
      <Toaster
        position="top-right"
        gutter={10}
        containerClassName="pointer-events-none"
        toastOptions={{
          duration: 2200,
          style: { background: "transparent", boxShadow: "none", padding: 0 },
        }}
      />
    </div>
  );
}
