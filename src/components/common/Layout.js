// src/components/common/Layout.js
import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollHelpers from "./ScrollHelpers"; // ⬅️ file you just created

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <ScrollHelpers /> {/* auto-scroll on route + floating button */}
    </div>
  );
}
