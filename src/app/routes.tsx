import { Routes, Route, Navigate } from "react-router-dom"
import Layout from "@components/layout/Layout"
import Home from "@pages/Home"
import Catalog from "@pages/Catalog"
import Checkout from "@pages/Checkout"
import NotFound from "@pages/NotFound"
import ProductDetail from "@features/products/ProductDetail"

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  )
}
