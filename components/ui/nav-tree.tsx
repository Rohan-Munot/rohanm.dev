"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, use, type ComponentProps } from "react";

const NavTreeContext = createContext<string | undefined>(undefined);

function useNavActive() {
  const fromTree = use(NavTreeContext);
  const pathname = usePathname();
  return fromTree ?? pathname;
}

const connectorBefore =
  "before:absolute before:left-2 before:top-1/4 before:h-1/4 before:w-2.5 before:rounded-bl-sm before:border-l before:border-b before:border-muted-foreground before:content-['']";
const connectorAfter =
  "after:absolute after:left-3.5 after:top-[calc(50%-0.5px)] after:-translate-y-1/2 after:border-t after:border-r after:border-muted-foreground after:rotate-45 after:size-1 after:content-['']";
const indicatorVisibility =
  "before:opacity-0 after:opacity-0 hover:before:opacity-100 hover:after:opacity-100 data-[active]:before:opacity-100 data-[active]:after:opacity-100";

function NavTreeRoot({
  activeHref,
  className,
  children,
  ...props
}: ComponentProps<"ul"> & { activeHref?: string }) {
  const pathname = usePathname();

  return (
    <NavTreeContext value={activeHref ?? pathname}>
      <ul data-slot="nav-tree" className={className} {...props}>
        {children}
      </ul>
    </NavTreeContext>
  );
}

function NavTreeItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="nav-tree-item"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

function NavTreeTrigger({
  className,
  href,
  children,
  ...props
}: ComponentProps<typeof Link>) {
  const active = useNavActive();
  const isActive = active === href;

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      data-active={isActive || undefined}
      data-slot="nav-tree-trigger"
      href={href}
      className={cn(
        "flex cursor-pointer items-center rounded-sm text-lg has-[svg]:gap-2 has-[svg]:pl-1 data-active:bg-muted/60",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

function NavTreeGroup({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="nav-tree-group" className={className} {...props} />;
}

function NavTreeSubItem({
  className,
  href,
  children,
  ...props
}: ComponentProps<typeof Link>) {
  const active = useNavActive();
  const isActive = active === href;

  return (
    <li className="group/sub">
      <Link
        aria-current={isActive ? "page" : undefined}
        data-active={isActive || undefined}
        data-slot="nav-tree-sub-item"
        href={href}
        className={cn(
          "relative block cursor-pointer rounded-sm pl-7 hover:bg-muted/60",
          connectorBefore,
          connectorAfter,
          indicatorVisibility,
          className,
        )}
        {...props}
      >
        <span
          aria-hidden
          data-slot="nav-tree-rail"
          className="pointer-events-none absolute -top-1.5 left-2 hidden w-px bg-muted-foreground group-has-data-active/sub:block group-has-data-active/sub:h-1/2 group-has-[~_li_[data-active]]/sub:-top-1.5 group-has-[~_li_[data-active]]/sub:bottom-0 group-has-[~_li_[data-active]]/sub:block"
        />
        <p className="py-1">{children}</p>
      </Link>
    </li>
  );
}

const NavTree = Object.assign(NavTreeRoot, {
  Item: NavTreeItem,
  Trigger: NavTreeTrigger,
  Group: NavTreeGroup,
  SubItem: NavTreeSubItem,
});

export default NavTree;
export { NavTreeItem, NavTreeTrigger, NavTreeGroup, NavTreeSubItem };
