import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-ink text-white hover:bg-ink/85",
  outline: "ring-ink text-ink hover:bg-ink/5 ring-[1.5px] ring-inset",
  sun: "bg-sun text-ink hover:bg-sun/85",
};

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: keyof typeof variants;
};

export function ButtonLink({ variant = "primary", ...props }: ButtonLinkProps) {
  return (
    <Link
      className={`inline-flex min-h-12.5 items-center rounded-lg px-6 text-lg font-semibold transition-colors ${variants[variant]}`}
      {...props}
    />
  );
}
