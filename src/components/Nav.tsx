"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";

export default function Nav() {
  const pathname = usePathname() ?? "/";
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));
  return (
    <nav aria-label="주 메뉴">
      <ul>
        {nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={item.label === "BOOKING" ? "cta" : undefined}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
