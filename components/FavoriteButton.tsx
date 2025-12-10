import { Heart } from "lucide-react";
import Link from "next/link";
import React from "react";

const FavoriteButton = () => {
  return (
    <Link href={"/cart"} className="group relative">
      <Heart className="w-5 h-5 hover:text-light_green hoverEffect" />
      <span className="absolute -top-1 -right-1 bg-dark_green text-white h-3.5 w-3.5 rounded-full text-sm font-semibold flex justify-center items-center">
        0
      </span>
    </Link>
  );
};

export default FavoriteButton;
