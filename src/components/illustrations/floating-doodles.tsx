import Image from "next/image";
import { doodleSizes, type Doodle } from "@/data/doodles";

type FloatingDoodlesProps = {
  doodles: Doodle[];
  tone?: "day" | "night";
};

/** Faint drawings drifting behind the content of the nearest positioned parent. */
export function FloatingDoodles({
  doodles,
  tone = "day",
}: FloatingDoodlesProps) {
  const suffix = tone === "night" ? "-night" : "";
  const opacity = tone === "night" ? "opacity-[0.24]" : "opacity-[0.17]";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {doodles.map((doodle) => (
        <div
          key={`${doodle.name}-${doodle.left}-${doodle.top}`}
          className={`absolute ${opacity} ${doodle.hideOnMobile ? "max-md:hidden" : ""}`}
          style={{
            left: `${doodle.left}%`,
            top: `${doodle.top}%`,
            width: doodle.width,
            animation: `drift-${doodle.path} ${doodle.duration}s ease-in-out -${doodle.delay}s infinite`,
          }}
        >
          <Image
            src={`/illustrations/doodles/${doodle.name}${suffix}.svg`}
            {...doodleSizes[doodle.name]}
            alt=""
            className="h-auto w-full"
            style={{ rotate: `${doodle.rotate}deg` }}
          />
        </div>
      ))}
    </div>
  );
}
