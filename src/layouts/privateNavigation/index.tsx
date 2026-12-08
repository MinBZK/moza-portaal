"use client";

import { usePathname } from "next/navigation";
import {
  SideNav,
  SideNavItem,
  SideNavLink,
  SideNavList,
} from "@/components/rhc";
import { MENU_ID, useMenuOpen } from "@/layouts/navigation/menuKnop";

const PrivateNavigation = () => {
  const pathname = usePathname();
  const open = useMenuOpen();
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <SideNav aria-label="Hoofdmenu">
      <div
        id={MENU_ID}
        className={
          open
            ? "rhc-mox-menu-lists rhc-mox-menu-lists--open"
            : "rhc-mox-menu-lists"
        }
      >
        <SideNavList>
          <SideNavItem>
            <SideNavLink current={isActive("/")} href="/" icon="home">
              Home
            </SideNavLink>
          </SideNavItem>
        </SideNavList>
        <SideNavList>
          <SideNavItem>
            <SideNavLink
              current={isActive("/bedrijfsgegevens")}
              href="/bedrijfsgegevens"
              icon="briefcase"
            >
              Bedrijfsgegevens
            </SideNavLink>
          </SideNavItem>
          <SideNavItem>
            <SideNavLink
              current={isActive("/contactgegevens")}
              href="/contactgegevens/zakelijk"
              icon="inbox"
            >
              Contactgegevens
            </SideNavLink>
          </SideNavItem>
          <SideNavItem>
            <SideNavLink
              current={isActive("/actualiteiten")}
              href="/actualiteiten"
              icon="activiteit"
            >
              Actualiteiten
            </SideNavLink>
          </SideNavItem>
          <SideNavItem>
            <SideNavLink
              current={isActive("/berichteninuwbuurt")}
              href="/berichteninuwbuurt"
              icon="locatiemarker"
            >
              Berichten in uw buurt
            </SideNavLink>
          </SideNavItem>
        </SideNavList>
        <SideNavList>
          <SideNavItem>
            <SideNavLink
              current={isActive("/instellingen")}
              href="/instellingen"
              icon="instellingen"
            >
              Instellingen
            </SideNavLink>
          </SideNavItem>
        </SideNavList>
      </div>
    </SideNav>
  );
};

export default PrivateNavigation;
