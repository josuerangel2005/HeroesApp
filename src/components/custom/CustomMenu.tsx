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
    <NavigationMenu>
      <NavigationMenuList className="flex gap-4">
        {/* Home */}
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link to="/" />}
            className={cn(
              "rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200 ease-in-out",
              isActive("/")
                ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md transform scale-105"
                : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 hover:text-blue-800 hover:shadow-sm",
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
              "rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200 ease-in-out",
              isActive("/search")
                ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md transform scale-105"
                : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 hover:text-blue-800 hover:shadow-sm",
            )}
          >
            Buscar Superhéroes
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
