import { Link } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";
import { cn } from "@/lib/utils";

interface CustomMenuProps {
  pathname: string;
}

export const CustomMenu = ({ pathname }: CustomMenuProps) => {
  const isActive = (path: string) => pathname === path;

  return (
    <NavigationMenu className="fixed inset-x-0 top-0 z-20 bg-white/95 backdrop-blur-sm shadow-md max-w-none">
      <NavigationMenuList className="flex flex-nowrap items-center justify-center space-x-4 px-4 py-2">
        {/* Home */}
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link to="/" />}
            className={cn(
              "flex items-center px-4 py-2 text-base font-medium rounded-lg transition-all duration-300 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2",
              isActive("/")
                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-900",
            )}
          >
            Home
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* Search */}
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link to="/search" />}
            className={cn(
              "flex items-center px-4 py-2 text-base font-medium rounded-lg transition-all duration-300 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2",
              isActive("/search")
                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-900",
            )}
          >
            Buscar Superhéroes
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

