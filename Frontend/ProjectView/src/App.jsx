import ScrollToTop from "./ScrollToTop";

import { Route, Routes } from "react-router-dom";

import Home from "./User/Pages/HomePage";
import Products from "./User/Pages/ProductsPage";
import ProductsCategoryPage from "./User/Pages/ProductsCategoryPage";
import ProductDetailsPage from "./User/Pages/ProductDetailsPage";
import CartPage from "./User/Pages/Cartpage";
import CheckoutPage from "./User/Pages/CheckoutPage";
import WishlistPage from "./User/Pages/WishlistPage";
import AboutUsPage from "./User/Pages/AboutUsPage";
import OrderDetailsPage from "./User/Pages/OrderDetailsPage";
import EditProfilePage from "./User/Pages/EditProfilePage";
import ContactPage from "./User/Pages/ContactPage";
import OrdersPage from "./User/Pages/OrdersPage";

import UserLayout from "./User/Components/Layout/UserLayout";

import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishlistContext";

import AdminLayout from "./Admin/AdminLayout/AdminLayout";
import "./App.css";
import DashboardPage from "./Admin/Pages/DashboardPage";
import AdminProductsPage from "./Admin/Pages/AdminProductsPage";
import ProductFormPage from "./Admin/Pages/ProductFormPage";
import CategoriesPage from "./Admin/Pages/CategoriesPage";
import AdminOrdersPage from "./Admin/Pages/AdminOrdersPage";
import AdminOrderDetailsPage from "./Admin/Pages/AdminOrderDetailsPage";
import AdminUsersPage from "./Admin/Pages/AdminUsersPage";
import AdminUserDetailsPage from "./Admin/Pages/UserDetailsPage";
import SettingsPage from "./Admin/Pages/SettingsPage";
import AdminGuard from "./Context/AdminGuard";
import ConfirmEmail from "./User/Pages/ConfirmEmailPage";
import CategoryFormPage from "./Admin/Pages/CategoryFormPage";

function App() {
  return (
    <>
      <CartProvider>
        <WishlistProvider>
          <ScrollToTop />

          <Routes>
            <Route element={<UserLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/confirm-email" element={<ConfirmEmail />} />
              <Route path="/products" element={<Products />} />
              <Route
                path="/productsCategory/:id"
                element={<ProductsCategoryPage />}
              />
              <Route
                path="/product/details/:id"
                element={<ProductDetailsPage />}
              />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/order/details/:id" element={<OrderDetailsPage />} />
              <Route path="/edit/profile" element={<EditProfilePage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>
            <Route
              path="/admin"
              element={
                <AdminGuard>
                  <AdminLayout />
                </AdminGuard>
              }
            >
              <Route path="" element={<DashboardPage />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="products/new" element={<ProductFormPage />} />
              <Route path="products/:id/edit" element={<ProductFormPage />} />
              <Route path="categories" element={<CategoriesPage />} />
              <Route path="orders" element={<AdminOrdersPage />} />
              <Route
                path="order/details/:id"
                element={<AdminOrderDetailsPage />}
              />
              <Route path="users" element={<AdminUsersPage />} />
              <Route
                path="user/details/:id"
                element={<AdminUserDetailsPage />}
              />
              <Route path="settings" element={<SettingsPage />} />
              <Route
                path="/admin/categories/add"
                element={<CategoryFormPage />}
              />

              <Route
                path="/admin/categories/edit/:id"
                element={<CategoryFormPage />}
              />
            </Route>
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </>
  );
}

export default App;
