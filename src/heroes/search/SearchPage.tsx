import { CustomoJumbotron } from "@/components/custom/CustomoJumbotron";
import { HeroStats } from "../components/HeroStats";
import { SearchControls } from "./ui/SearchControls";
import { useLocation } from "react-router";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";

export const SearchPage = () => {
  const { pathname } = useLocation();
  return (
    <>
      <CustomoJumbotron
        title="Búsqueda de Superhéroes"
        description="Descubre, explora y administra super héroes y villanos"
      ></CustomoJumbotron>
      <CustomBreadcrumbs pathname={pathname} />
      <HeroStats></HeroStats>
      {/* Filter and search */}
      <SearchControls></SearchControls>
    </>
  );
};

export default SearchPage;
