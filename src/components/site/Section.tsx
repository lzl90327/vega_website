import type { HTMLAttributes } from "react";

export function Section({
  id,
  className = "",
  children,
  ...rest
}: HTMLAttributes<HTMLElement>) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 md:scroll-mt-24 ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}
