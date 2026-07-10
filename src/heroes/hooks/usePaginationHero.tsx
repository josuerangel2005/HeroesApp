import { useQuery } from "@tanstack/react-query";
import { getHeroesByPageAction } from "../actions/get-heroes-by-page.action";

interface usePaginationHeroProps {
  page: number;
  limit: number;
  category: string;
}
export const usePaginationHero = ({
  page,
  limit,
  category = "all",
}: usePaginationHeroProps) => {
  return useQuery({
    queryKey: ["heroes", { page, limit, category }],
    queryFn: () => getHeroesByPageAction(page, limit, category),
    staleTime: 1000 * 60 * 5,
  });
};
