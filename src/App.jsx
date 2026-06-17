import "./assets/tailwind.css";
import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Daisyui from "./pages/Daisyui"

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductsDetail";


const LandingPage = React.lazy(() => import("./pertemuan8/pages/LandingPage"));

// Lazy semua pages
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Orders = React.lazy(() => import("./pages/Orders"));
const Customers = React.lazy(() => import("./pages/Customers"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

const Login = React.lazy(() => import("./pages/auth/Login"));
const Register = React.lazy(() => import("./pages/auth/Registrasi"));
const Forgot = React.lazy(() => import("./pages/auth/Forgot"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/guest" element={<LandingPage />} />
        {/* Main Layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          
          <Route path="/products" element={<Products />} />
          
          <Route path="/products/:id" element={<ProductDetail />} /> 
       
            <Route path="/daisyui" element={<Daisyui />} /> 
        </Route>

        {/* Auth Layout */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registrasi" element={<Register />} />
          <Route path="/forgot" element={<Forgot />} />
        </Route>

        {/* Not Found (taruh paling bawah) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;