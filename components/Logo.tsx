import { cn } from "@/lib/utils";
import Link from "next/link";

const Logo = ({
  className,
  spanColor,
}: {
  className?: string;
  spanColor?: string;
}) => {
  return (
    <Link href="/">
      <h2
        className={cn(
          "text-2xl text-dark_green font-black tracking-wider uppercase hover:text-light_green hoverEffect group font-sans",
          className
        )}
      >
        Buyli
        <span
          className={cn(
            "text-light_green group-hover:text-dark_green hoverEffect",
            spanColor
          )}
        >
          X
        </span>
      </h2>
    </Link>
  );
};

export default Logo;
