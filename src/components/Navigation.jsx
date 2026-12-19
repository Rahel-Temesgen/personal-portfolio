import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useGlobalContext } from "./context";

const Navigation = () => {
  const { isSidebarOpen } = useGlobalContext();
  return (
    <>
      <Navbar />
      {isSidebarOpen && <Sidebar />}
    </>
  );
};

export default Navigation;
