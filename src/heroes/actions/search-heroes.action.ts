import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/hero.interface";

interface Option {
  category?: string;
  name?: string;
  status?: string;
  strength?: string;
  team?: string;
  universe?: string;
}

const BASE_URL = import.meta.env.VITE_API_URL;

export const searchHeroesAction = async (opciones: Option) => {
  if (
    !opciones.category &&
    !opciones.name &&
    !opciones.status &&
    !opciones.strength &&
    !opciones.team &&
    !opciones.universe
  ) {
    return [] as Hero[];
  }
  const response = (
    await heroApi.get<Hero[]>(`/search`, {
      params: {
        name: opciones.name,
        strength: opciones.strength,
      },
    })
  ).data;

  return response.map((hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));
};
