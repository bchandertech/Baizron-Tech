"use client";

import Link from "next/link";
import { useEffect, type ComponentProps } from "react";

type HomeLinkProps = Omit<ComponentProps<typeof Link>, "href">;

export function HomeLink({ onClick, ...props }: HomeLinkProps) {
  useEffect(() => {
    const removeTopHash = () => {
      if (window.location.hash !== "#top") {
        return;
      }

      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    };

    removeTopHash();
    window.addEventListener("hashchange", removeTopHash);
    return () => window.removeEventListener("hashchange", removeTopHash);
  }, []);

  return (
    <Link
      {...props}
      href="/"
      scroll={false}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
        window.scrollTo({ top: 0, behavior: "instant" });
      }}
    />
  );
}
