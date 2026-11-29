import type { ComponentPropsWithoutRef, ElementType } from "react";

type Props<T extends ElementType> = { as?: T; className?: string } & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

export function Container<T extends ElementType = "div">({ as, className = "", ...rest }: Props<T>) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={`mx-auto w-full max-w-(--container-site) px-4 sm:px-6 lg:px-8 ${className}`} {...rest} />;
}
