import Image from "next/image";
import { illustrations, type IllustrationName } from "@/data/illustrations";

type IllustrationProps = {
  name: IllustrationName;
  /** Leave empty when the drawing is only decoration. */
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
};

export function Illustration({ name, alt, ...props }: IllustrationProps) {
  return (
    <Image
      src={`/illustrations/${name}.svg`}
      alt={alt}
      {...illustrations[name]}
      {...props}
    />
  );
}
