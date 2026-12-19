import { useCallback, useState } from "react";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import MainLayout from "./layouts/MainLayout";
import Welcome from "./components/Welcome";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/projects" element={<ProjectPage />} />
      <Route path="/lets-talk" element={<ContactPage />} />
      <Route path="/contact" element={<Navigate to="/lets-talk" replace />} />
    </Route>
  )
);

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  const finishWelcome = useCallback(() => {
    setShowWelcome(false);
  }, []);

  return (
    <>
      <RouterProvider router={router} />
      {showWelcome && <Welcome onFinish={finishWelcome} />}
    </>
  );
}

export default App;
