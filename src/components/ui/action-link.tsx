import type { ComponentPropsWithoutRef } from "react";

type ActionLinkProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "className" | "href"
> & {
  href: string;
  variant?: "primary" | "secondary";
};

export function ActionLink({ variant = "primary", ...props }: ActionLinkProps) {
  return (
    <a
      className={variant === "primary" ? "cta" : "secondary action-secondary"}
      {...props}
    />
  );
}
