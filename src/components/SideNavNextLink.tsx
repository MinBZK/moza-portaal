import Link from "next/link";
import type { ComponentProps } from "react";
import { Icon } from "@/components/rhc";

type IconId = ComponentProps<typeof Icon>["icon"];

/**
 * A link in the side navigation, like SideNavLink from RHC, but via next/link.
 * SideNavLink renders a plain <a>, so every click loaded the whole page again:
 * the menu, the unread counter and the messages in memory started over.
 */
const SideNavNextLink = ({
  current = false,
  icon,
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "aria-current"> & {
  current?: boolean;
  icon?: IconId;
}) => (
  <Link
    {...props}
    className={
      className ? `rhc-side-nav__link ${className}` : "rhc-side-nav__link"
    }
    aria-current={current ? "page" : undefined}
  >
    {icon && <Icon icon={icon} />}
    {children}
  </Link>
);

export default SideNavNextLink;
