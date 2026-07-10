import { heroApi } from "../api/hero.api";
import type { HeroesResponse } from "../types/get-hero.response";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroesByPageAction = async (
  page: number,
  limit: number = 6,
  category: string = "all",
): Promise<HeroesResponse> => {
  if (isNaN(page)) page = 1;
  if (isNaN(limit)) limit = 1;

  const response = (
    await heroApi.get<HeroesResponse>("/", {
      params: {
        limit,
        offset: limit * (page - 1),
        category,
      },
    })
  ).data;
  const heroes = response.heroes.map((hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));
  return {
    ...response,
    heroes,
  };
};
