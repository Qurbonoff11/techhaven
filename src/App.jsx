import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<Catalog mode="all" />} />
        <Route path="deals" element={<Catalog mode="deals" />} />
        <Route path="new" element={<Catalog mode="new" />} />
        <Route path="contact" element={<Contact />} />
      </Route>
      <Route path="/signin" element={<Auth key="signin" mode="signin" />} />
      <Route path="/signup" element={<Auth key="signup" mode="signup" />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
