import { useState } from "react";
import { Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import AdminSidebar from "../components/admin/AdminSidebar";
import { ADMIN_TABS } from "../components/admin/tabs";

export default function Admin() {
  const { user } = useAuth();
  const [tab, setTab] = useState(ADMIN_TABS[0].key);
  if (user?.role !== "admin")
    return <Navigate to="/signin" state={{ from: "/admin" }} replace />;

  const { Component } = ADMIN_TABS.find((t) => t.key === tab);
  return (
    <div className="flex min-h-screen">
      <AdminSidebar tab={tab} onChange={setTab} />
      <main className="min-w-0 flex-1 overflow-auto p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <Component />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
