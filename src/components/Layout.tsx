import type { ReactNode } from "react";
import { motion } from "framer-motion";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="visionx-app-shell">
      <Sidebar />

      <div className="visionx-main-layout">
        <Navbar />

        <main className="visionx-content">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="visionx-page-transition"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default Layout;
