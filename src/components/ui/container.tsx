import type { ComponentProps } from "react";

/** Centers content and gives it the site's side padding. */
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`mx-auto w-full max-w-300 px-5 md:px-10 ${className}`}
      {...props}
    />
  );
}
