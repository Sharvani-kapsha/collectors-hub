import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar";
import Marketplace from "./pages/Marketplace";
import ProductDetails from "./pages/ProductDetails";
import Collection from "./pages/collection";
import Community from "./pages/Community";
import PostDetails from "./pages/postdetails";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <Navigate
              to="/marketplace"
              replace
            />
          }
        />

        {/* Marketplace */}
        <Route
          path="/marketplace"
          element={<Marketplace />}
        />

        {/* Product Details */}
        <Route
          path="/marketplace/:id"
          element={<ProductDetails />}
        />

        {/* Community */}
        <Route
          path="/community"
          element={<Community />}
        />

        {/* Community Post Details */}
        <Route
          path="/community/:id"
          element={<PostDetails />}
        />

        {/* My Collection */}
        <Route
          path="/collection"
          element={<Collection />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;