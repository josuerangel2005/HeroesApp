import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, Eye, Gauge, Heart, Shield, Zap } from "lucide-react";
import type { Hero } from "../types/hero.interface";
import { useNavigate } from "react-router";
import { use } from "react";
import { FavoriteHeroContext } from "../context/FavoriteHeroContext";

interface HeroGridCardProps {
  heroe: Hero;
}

export const HeroGridCard = (props: HeroGridCardProps) => {
  const powersToShow = props.heroe.powers.slice(0, 2);
  const residue = props.heroe.powers.slice(2);
  const navigate = useNavigate();

  const { toggleFavorite, isFavorite } = use(FavoriteHeroContext);

  const handleClick = () => {
    navigate(`/heroes/${props.heroe.slug}`);
  };

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50">
      <div className="relative h-64 ">
        <img
          src={props.heroe.image}
          alt="Superman"
          className="object-cover cursor-pointer transition-all duration-500 group-hover:scale-110 absolute top-[-30px] w-full h-[410px]"
          onClick={() => handleClick()}
        />

        {/* Status indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${props.heroe.status === "Active" ? "bg-green-500" : "bg-red-500"}`}
          />
          <Badge
            variant="secondary"
            className="text-xs bg-white/90 text-gray-700"
          >
            {props.heroe.status}
          </Badge>
        </div>

        {/* Universe badge */}
        {props.heroe.universe === "DC" ? (
          <Badge className="absolute top-3 right-3 text-xs bg-blue-600 text-white">
            {props.heroe.universe}
          </Badge>
        ) : (
          <Badge className="absolute top-3 right-3 text-xs bg-red-600 text-white">
            {props.heroe.universe}
          </Badge>
        )}

        {/* Favorite button */}
        <Button
          size="sm"
          variant="ghost"
          className="absolute bottom-3 right-3 bg-white/90 hover:bg-white"
          onClick={() => toggleFavorite(props.heroe)}
        >
          <Heart
            className={`h-4 w-4 ${
              isFavorite(props.heroe)
                ? "fill-red-500 text-red-500"
                : "text-gray-600"
            }`}
          />
        </Button>

        {/* View details button */}
        <Button
          size="sm"
          variant="ghost"
          className="absolute bottom-3 left-3 bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Eye className="h-4 w-4 text-gray-600" />
        </Button>
      </div>

      <CardHeader className="py-3 z-10 bg-gray-100/50 backdrop-blur-sm relative top-5 group-hover:top-[-5px] transition-all duration-300">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-bold text-lg leading-tight">
              {props.heroe.alias}
            </h3>
            <p className="text-sm text-gray-600">{props.heroe.name}</p>
          </div>
          {props.heroe.category === "Hero" ? (
            <Badge className="text-xs bg-green-100 text-green-800 border-green-200">
              {props.heroe.category}
            </Badge>
          ) : (
            <Badge className="text-xs bg-indigo-100 text-indigo-800 border-indigo-200">
              {props.heroe.category}
            </Badge>
          )}
        </div>
        <Badge variant="outline" className="w-fit text-xs">
          {props.heroe.team}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4 mt-6">
        <p className="text-sm text-gray-600 line-clamp-2">
          {props.heroe.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-orange-500" />
              <span className="text-xs font-medium">Fuerza</span>
            </div>
            <Progress
              value={props.heroe.strength * 10}
              className="h-2"
              activeColor="bg-orange-500"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Brain className="h-3 w-3 text-blue-500" />
              <span className="text-xs font-medium">Inteligencia</span>
            </div>
            <Progress
              value={props.heroe.intelligence * 10}
              className="h-2"
              activeColor="bg-blue-500"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Gauge className="h-3 w-3 text-green-500" />
              <span className="text-xs font-medium">Velocidad</span>
            </div>
            <Progress
              value={props.heroe.speed * 10}
              className="h-2"
              activeColor="bg-green-500"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Shield className="h-3 w-3 text-purple-500" />
              <span className="text-xs font-medium">Durabilidad</span>
            </div>
            <Progress
              value={props.heroe.durability * 10}
              className="h-2"
              activeColor="bg-purple-500"
            />
          </div>
        </div>

        {/* Powers */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Powers:</h4>
          <div className="flex flex-wrap gap-1">
            {powersToShow.map((power, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {power}
              </Badge>
            ))}
            {residue && (
              <Badge variant="outline" className="text-xs bg-gray-100">
                +{residue.length} more
              </Badge>
            )}
          </div>
        </div>

        <div className="text-xs text-gray-500 pt-2 border-t">
          {props.heroe.firstAppearance}
        </div>
      </CardContent>
    </Card>
  );
};
