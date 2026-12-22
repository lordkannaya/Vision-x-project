
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

import ThemeProvider from "./ThemeProvider";
import Layout from "./components/Layout";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Analytics from "./pages/Analytics";
import Projects from "./pages/Projects";
import MySubscription from "./pages/MySubscription";
import Settings from "./pages/Settings";
import ImageAnalyzer from "./pages/ImageAnalyzer";
import VideoAnalyzer from "./pages/VideoAnalyzer";
import AIChat from "./pages/AIChat";
import AnalysisHistory from "./pages/AnalysisHistory";

function AnimatedPage({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
      transition={{
        duration: 0.35,
        ease: "easeInOut",
      }}
      style={{
        width: "100%",
        minHeight: "100%",
      }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <AnimatedPage>
              <Landing />
            </AnimatedPage>
          }
        />

        <Route
          path="/login"
          element={
            <AnimatedPage>
              <Login />
            </AnimatedPage>
          }
        />

        <Route
          path="/dashboard"
          element={
            <Layout>
              <AnimatedPage>
                <Dashboard />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/profile"
          element={
            <Layout>
              <AnimatedPage>
                <Profile />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/analytics"
          element={
            <Layout>
              <AnimatedPage>
                <Analytics />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/projects"
          element={
            <Layout>
              <AnimatedPage>
                <Projects />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/analysis-history"
          element={
            <Layout>
              <AnimatedPage>
                <AnalysisHistory />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/subscription"
          element={
            <Layout>
              <AnimatedPage>
                <MySubscription />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/settings"
          element={
            <Layout>
              <AnimatedPage>
                <Settings />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/image-analyzer"
          element={
            <Layout>
              <AnimatedPage>
                <ImageAnalyzer />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/video-analyzer"
          element={
            <Layout>
              <AnimatedPage>
                <VideoAnalyzer />
              </AnimatedPage>
            </Layout>
          }
        />

        <Route
          path="/ai-chat"
          element={
            <Layout>
              <AnimatedPage>
                <AIChat />
              </AnimatedPage>
            </Layout>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
