
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Analytics from "./pages/Analytics";
import Projects from "./pages/Projects";
import MySubscription from "./pages/MySubscription";
import Settings from "./pages/Settings";
import ImageAnalyzer from "./pages/ImageAnalyzer";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/subscription" element={<MySubscription />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/image-analyzer" element={<ImageAnalyzer />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
