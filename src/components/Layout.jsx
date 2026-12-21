import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./navbar/Navbar";
import Footer from "./Footer";

function Layout() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#FBF9F5] text-[#18201B]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<div className="min-h-dvh" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
