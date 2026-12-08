import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import useScrollToTop from "../../hooks/useScrollToTop";
import CartDrawer from "../cart/CartDrawer";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  useScrollToTop(pathname);
  return (
    <div className="mx-auto max-w-300 px-4 pb-10">
      <TopBar />
      <Header />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
