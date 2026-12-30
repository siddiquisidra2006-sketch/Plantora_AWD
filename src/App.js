import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Admin from "./pages/admin";
import Supplier from "./pages/supplier";
import Home from "./pages/Home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Products from "./pages/product";
import ProductDetails from "./pages/productdetails";
import Cart from "./pages/cart";
import Checkout from "./pages/checkout";
import OrderSuccess from "./pages/ordersuccess";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import AdminProducts from "./pages/adminproducts";
import AdminOrders from "./pages/adminorders";
import AdminCustomers from "./pages/admincustomers";
import AdminSuppliers from "./pages/adminsuppliers";
import SupplierProducts from "./pages/supplierproducts";
import SupplierAddProduct from "./pages/supplieraddproduct";
import SupplierEditProduct from "./pages/suppliereditproduct";
import SupplierStock from "./pages/supplierstock";
import SupplierOrders from "./components/supplierorders";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/plants" element={<Products />} />
        <Route path="/seeds" element={<Products />} />
        <Route path="/pots" element={<Products />} />
        <Route path="/soil" element={<Products />} />
        <Route path="/fertilizers" element={<Products />} />
        <Route path="/tools" element={<Products />} />
        <Route path="/watering" element={<Products />} />
        <Route path="/pest-control" element={<Products />} />
        <Route path="/decor" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/supplier" element={<Supplier />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />}/>
        <Route path="/admin/customers" element={<AdminCustomers />}/>
        <Route path="/admin/suppliers" element={<AdminSuppliers />}/>
        <Route path="/supplier/products" element={<SupplierProducts />}/>
        <Route path="/supplier/products/add" element={<SupplierAddProduct />}/>
        <Route path="/supplier/products/edit/:id" element={<SupplierEditProduct />}/>
        <Route path="/supplier/stock" element={<SupplierStock />}/>
        <Route path="/supplier/orders" element={<SupplierOrders />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;