import { createContext, type PropsWithChildren } from "react";
import { useLocation } from "react-router";

interface RoutesContextProps {
  pathname: string;
}

export const RoutesContext = createContext({} as RoutesContextProps);

export const RoutesContextProvider = ({ children }: PropsWithChildren) => {
  const { pathname } = useLocation();
  return <RoutesContext value={{ pathname }}>{children}</RoutesContext>;
};
