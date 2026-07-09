import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Heart } from "lucide-react";
import { CustomoJumbotron } from "@/components/custom/CustomoJumbotron";
import { HeroStats } from "../components/HeroStats";
import { HeroGrid } from "../components/HeroGrid";
import { use, useMemo } from "react";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { RoutesContext } from "@/context/RoutesContext";
import { getHeroesByPageAction } from "../actions/get-heroes-by-page.action";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") ?? "all";
  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "6";

  const handleActiveTab = (tab: string): void =>
    setSearchParams((prev) => {
      prev.set("tab", tab);
      return prev;
    });

  const selectedTab = useMemo(() => {
    const validTabs = ["all", "favorites", "heroes", "villains"];
    return validTabs.includes(activeTab) ? activeTab : "all";
  }, [activeTab]);

  const { pathname } = use(RoutesContext);

  const { data: heroesResponse } = useQuery({
    queryKey: ["heroes"],
    queryFn: () => getHeroesByPageAction(+page, +limit),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <>
      <>
        {/* Header */}
        <CustomoJumbotron
          title="Universo de Superhéroes"
          description="Descubre, explora y administra super héroes y villanos"
        ></CustomoJumbotron>

        <CustomBreadcrumbs pathname={pathname} />

        {/* Stats Dashboard */}
        <HeroStats></HeroStats>
        {/* Controls */}
        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger
              className="cursor-pointer"
              value="all"
              onClick={() => handleActiveTab("all")}
            >
              All Characters (16)
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => handleActiveTab("favorites")}
            >
              <Heart className="h-4 w-4" />
              Favorites (3)
            </TabsTrigger>
            <TabsTrigger
              value="heroes"
              className="cursor-pointer"
              onClick={() => handleActiveTab("heroes")}
            >
              Heroes (12)
            </TabsTrigger>
            <TabsTrigger
              className="cursor-pointer"
              value="villains"
              onClick={() => handleActiveTab("villains")}
            >
              Villains (2)
            </TabsTrigger>
          </TabsList>

          <TabsContent value={"all"}>
            <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>

          <TabsContent value={"favorites"}>
            <HeroGrid heroes={[]}></HeroGrid>
          </TabsContent>

          <TabsContent value={"heroes"}>
            <HeroGrid heroes={[]}></HeroGrid>
          </TabsContent>

          <TabsContent value={"villains"}>
            <HeroGrid heroes={[]}></HeroGrid>
          </TabsContent>
        </Tabs>
        {/* Pagination */}
        <CustomPagination totalPages={8}></CustomPagination>
      </>
    </>
  );
};
