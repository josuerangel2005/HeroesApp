import { AdminPage } from "@/admin/pages/AdminPage";
import { HomePage } from "@/heroes/home/HomePage";
import { AdminLayout } from "@/heroes/layouts/AdminLayout";
import { HeroesLayout } from "@/heroes/layouts/HeroesLayout";
import { HeroPage } from "@/heroes/pages/hero/HeroPage";
import { RootLayout } from "@/layouts/RootLayout";
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";

const SearchPage = lazy(() => import("@/heroes/search/SearchPage"));

export const appRouter = createBrowserRouter([
  {
    element: <RootLayout></RootLayout>,
    children: [
      {
        path: "/",
        element: <HeroesLayout></HeroesLayout>,
        children: [
          {
            index: true,
            element: <HomePage></HomePage>,
          },

          {
            path: "heroes/:idSlug",
            element: <HeroPage></HeroPage>,
          },
          {
            path: "search",
            element: <SearchPage></SearchPage>,
          },
          {
            path: "*",
            element: <Navigate to={"/"}></Navigate>,
          },
        ],
      },
      {
        path: "/admin",
        element: <AdminLayout></AdminLayout>,
        children: [
          {
            index: true,
            element: <AdminPage></AdminPage>,
          },
        ],
      },
    ],
  },
]);
