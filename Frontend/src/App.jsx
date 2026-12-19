
import { BrowserRouter, Routes, Route } from "react-router-dom";

// CUSTOMER PAGES
import Home from "./pages/Home/Home";
import Login from "./pages/login/login";
import Register from "./pages/Register/Register";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import CategoryPage from "./pages/Categories/Categories";
import Products from "./pages/Products/Products";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import BecomeSeller from "./pages/BecomeSeller/BecomeSeller";

// CUSTOMER COMPONENTS
import Loading from "./components/Loading/Loading";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

// CONTEXT
import { WishlistProvider } from "./Context/WishlistContext";

// ADMIN COMPONENTS
import AdminLayout from "./admin/components/AdminLayout/AdminLayout";

// ADMIN PAGES
import Dashboard from "./admin/pages/Dashboard/Dashboard";
import AdminProducts from "./admin/pages/Products/Products";
import AddProduct from "./admin/pages/AddProduct/AddProduct";
import Categories from "./admin/pages/Categories/Categories";
import Sellers from "./admin/pages/Sellers/Sellers";
import Settings from "./admin/pages/Settings/Settings";
import AdminLogin from "./admin/pages/AdminLogin/AdminLogin";

// ADMIN GLOBAL CSS
import "./admin/Admin.css";

function App() {
  return (
    <WishlistProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Loading />

        <Routes>
          {/* ============================= */}
          {/* CUSTOMER WEBSITE ROUTES */}
          {/* ============================= */}

          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route
            path="/categories/:categorySlug"
            element={<CategoryPage />}
          />

          <Route path="/products" element={<Products />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/become-a-seller"
            element={<BecomeSeller />}
          />

          {/* ============================= */}
          {/* ADMIN LOGIN */}
          {/* ============================= */}

          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          {/* ============================= */}
          {/* ADMIN DASHBOARD */}
          {/* ============================= */}

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />

            <Route
              path="products"
              element={<AdminProducts />}
            />

            <Route
              path="products/add"
              element={<AddProduct />}
            />

            <Route
              path="categories"
              element={<Categories />}
            />

            <Route
              path="sellers"
              element={<Sellers />}
            />

            <Route
              path="settings"
              element={<Settings />}
            />
          </Route>

          {/* ============================= */}
          {/* 404 PAGE */}
          {/* ============================= */}

          <Route
            path="*"
            element={
              <div
                style={{
                  padding: "100px 20px",
                  textAlign: "center",
                }}
              >
                <h1>404 - Page Not Found</h1>
                <p>
                  The page you are looking for does not exist.
                </p>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </WishlistProvider>
  );
}

export default App;
