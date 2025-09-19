// src/layouts/RootLayout.jsx
import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

export default function RootLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration /> {/* 👈 auto scroll restore */}
    </>
  );
}
