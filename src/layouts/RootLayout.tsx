import { RoutesContextProvider } from "@/context/RoutesContext";
import { Outlet } from "react-router";

export const RootLayout = () => {
  return (
    <RoutesContextProvider>
      <Outlet></Outlet>
    </RoutesContextProvider>
  );
};
