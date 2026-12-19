import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Spotlight from "../components/Spotlight";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

const MainLayout = () => {
  return (
    <div className="relative min-h-screen bg-navy-900 text-cloud overflow-x-hidden">
      <Spotlight />
      <ScrollToTop />
      <Navigation />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;

