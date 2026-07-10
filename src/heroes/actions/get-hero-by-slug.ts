import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/hero.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroBySlugAction = async (idSlug: string): Promise<Hero> => {
  const response = (await heroApi.get<Hero>(`/${idSlug}`)).data;
  return {
    ...response,
    image: `${BASE_URL}/images/${response.image}`,
  };
};
