"use client";

import { usePathname } from "next/navigation";
import { SideNav, SideNavItem, SideNavList } from "@/components/rhc";
import SideNavNextLink from "@/components/SideNavNextLink";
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
            <SideNavNextLink current={isActive("/")} href="/" icon="home">
              Home
            </SideNavNextLink>
          </SideNavItem>
        </SideNavList>
        <SideNavList>
          <SideNavItem>
            <SideNavNextLink
              current={isActive("/bedrijfsgegevens")}
              href="/bedrijfsgegevens"
              icon="briefcase"
            >
              Bedrijfsgegevens
            </SideNavNextLink>
          </SideNavItem>
          <SideNavItem>
            <SideNavNextLink
              current={isActive("/contactgegevens")}
              href="/contactgegevens/zakelijk"
              icon="inbox"
            >
              Contactgegevens
            </SideNavNextLink>
          </SideNavItem>
          <SideNavItem>
            <SideNavNextLink
              current={isActive("/actualiteiten")}
              href="/actualiteiten"
              icon="activiteit"
            >
              Actualiteiten
            </SideNavNextLink>
          </SideNavItem>
          <SideNavItem>
            <SideNavNextLink
              current={isActive("/berichteninuwbuurt")}
              href="/berichteninuwbuurt"
              icon="locatiemarker"
            >
              Berichten in uw buurt
            </SideNavNextLink>
          </SideNavItem>
        </SideNavList>
        <SideNavList>
          <SideNavItem>
            <SideNavNextLink
              current={isActive("/instellingen")}
              href="/instellingen"
              icon="instellingen"
            >
              Instellingen
            </SideNavNextLink>
          </SideNavItem>
        </SideNavList>
      </div>
    </SideNav>
  );
};

export default PrivateNavigation;
