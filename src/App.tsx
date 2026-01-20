import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Decision from "@/pages/Decision";
import ScrollToTop from "@/components/shared/ScrollToTop";
import { ROUTES } from "@/config/routes";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.DECISION} element={<Decision />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
