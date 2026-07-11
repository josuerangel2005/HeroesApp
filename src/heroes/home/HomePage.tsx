import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Heart } from "lucide-react";
import { CustomoJumbotron } from "@/components/custom/CustomoJumbotron";
import { HeroStats } from "../components/HeroStats";
import { HeroGrid } from "../components/HeroGrid";
import { use, useMemo } from "react";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { RoutesContext } from "@/context/RoutesContext";
import { useSearchParams } from "react-router";
import { useHeroSummary } from "../hooks/useHeroSummary";
import { usePaginationHero } from "../hooks/usePaginationHero";
import { FavoriteHeroContext } from "../context/FavoriteHeroContext";

const validTabs = ["all", "favorites", "heroes", "villains"];

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") ?? "all";
  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "6";
  const category = searchParams.get("category") ?? "all";

  const handleNameTab = (tab: string): string => {
    switch (tab) {
      case "heroes":
        return "hero";
      case "villains":
        return "villain";
      default:
        return "all";
    }
  };

  const handleActiveTab = (tab: string): void =>
    setSearchParams((prev) => {
      prev.set("tab", tab);
      prev.set("category", handleNameTab(tab));
      prev.set("page", "1");
      return prev;
    });

  const selectedTab = useMemo(() => {
    return validTabs.includes(activeTab) ? activeTab : "all";
  }, [activeTab]);

  const { pathname } = use(RoutesContext);

  const { data: heroesResponse } = usePaginationHero({
    page: +page,
    limit: +limit,
    category,
  });

  const { data: summary } = useHeroSummary();

  const { favoriteCount, favorites } = use(FavoriteHeroContext);

  return (
    <>
      {/* Header */}
      <CustomoJumbotron
        title="Universo de Superhéroes"
        description="Descubre, explora y administra super héroes y villanos"
      ></CustomoJumbotron>

      <CustomBreadcrumbs pathname={pathname} />

      {/* Stats Dashboard */}
      <HeroStats favorites={favoriteCount}></HeroStats>
      {/* Controls */}
      {/* Tabs */}
      <Tabs value={selectedTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger
            className="cursor-pointer"
            value="all"
            onClick={() => handleActiveTab("all")}
          >
            Todos ({summary?.totalHeroes})
          </TabsTrigger>
          <TabsTrigger
            value="favorites"
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleActiveTab("favorites")}
          >
            <Heart className="h-4 w-4" />
            Favoritos ({favoriteCount})
          </TabsTrigger>
          <TabsTrigger
            value="heroes"
            className="cursor-pointer"
            onClick={() => handleActiveTab("heroes")}
          >
            Héroes ({summary?.heroCount})
          </TabsTrigger>
          <TabsTrigger
            className="cursor-pointer"
            value="villains"
            onClick={() => handleActiveTab("villains")}
          >
            Villanos ({summary?.villainCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={"all"}>
          <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
        </TabsContent>

        <TabsContent value={"favorites"}>
          <HeroGrid heroes={favorites ?? []}></HeroGrid>
        </TabsContent>

        <TabsContent value={"heroes"}>
          <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
        </TabsContent>

        <TabsContent value={"villains"}>
          <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
        </TabsContent>
      </Tabs>
      {/* Pagination */}
      <CustomPagination
        totalPages={heroesResponse?.pages ?? 1}
      ></CustomPagination>
    </>
  );
};
