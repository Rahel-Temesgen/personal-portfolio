import { createContext, useContext, useState } from "react";

const Context = createContext();

const Provider = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <Context.Provider value={{ isSidebarOpen, openSidebar, closeSidebar }}>
      {children}
    </Context.Provider>
  );
};

const useGlobalContext = () => useContext(Context);

export { Context, Provider, useGlobalContext };
