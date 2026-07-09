import { HeroGridCard } from "./HeroGridCard";
import type { Hero } from "../types/hero.interface";

interface HeroGridProps {
  heroes: Hero[];
}

export const HeroGrid = (props: HeroGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
      {props.heroes.map((heroe, index) => (
        <HeroGridCard key={index} heroe={heroe}></HeroGridCard>
      ))}
    </div>
  );
};
