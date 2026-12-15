import { SideNavItem, SideNavList } from "@/components/rhc";
import SideNavNextLink from "@/components/SideNavNextLink";
import { PackagesIcon } from "@/components/icons/packagesIcon";
import { PuzzleIcon } from "@/components/icons/puzzleIcon";

type MenuItem = { id: string; name: string };

/** The menu on the demo pages; the layout passes the items in. */
export type DemoMenu = {
  components: MenuItem[];
  lists: MenuItem[];
  patterns: MenuItem[];
};

const PATTERNS_PATH = "/demo/ontwerppatronen";

/**
 * Side navigation on the demo pages. On /demo: to the page of each
 * component. On the design patterns: to each pattern.
 */
const DemoNavigation = ({
  pathname,
  menu,
}: {
  pathname: string;
  menu: DemoMenu;
}) => {
  const onPatterns =
    pathname === PATTERNS_PATH || pathname.startsWith(`${PATTERNS_PATH}/`);
  return (
    <>
      <SideNavList>
        <SideNavItem>
          <SideNavNextLink href="/" icon="home">
            Home
          </SideNavNextLink>
        </SideNavItem>
      </SideNavList>
      {onPatterns ? (
        <>
          <SideNavList>
            <SideNavItem>
              <SideNavNextLink href="/demo">
                <PuzzleIcon />
                Componenten
              </SideNavNextLink>
            </SideNavItem>
            <SideNavItem>
              <SideNavNextLink
                current={pathname === PATTERNS_PATH}
                href={PATTERNS_PATH}
              >
                <PackagesIcon />
                Ontwerppatronen
              </SideNavNextLink>
            </SideNavItem>
          </SideNavList>
          <SideNavList>
            {menu.patterns.map(({ id, name }) => (
              <SideNavItem key={id}>
                <SideNavNextLink
                  current={pathname === `${PATTERNS_PATH}/${id}`}
                  href={`${PATTERNS_PATH}/${id}`}
                >
                  <PackagesIcon />
                  {name}
                </SideNavNextLink>
              </SideNavItem>
            ))}
          </SideNavList>
        </>
      ) : (
        <>
          <SideNavList>
            <SideNavItem>
              <SideNavNextLink current={pathname === "/demo"} href="/demo">
                <PuzzleIcon />
                Componenten
              </SideNavNextLink>
            </SideNavItem>
            <SideNavItem>
              <SideNavNextLink href={PATTERNS_PATH}>
                <PackagesIcon />
                Ontwerppatronen
              </SideNavNextLink>
            </SideNavItem>
          </SideNavList>
          <SideNavList>
            {menu.components.map(({ id, name }) => (
              <SideNavItem key={id}>
                <SideNavNextLink
                  current={pathname === `/demo/${id}`}
                  href={`/demo/${id}`}
                >
                  <PuzzleIcon />
                  {name}
                </SideNavNextLink>
              </SideNavItem>
            ))}
          </SideNavList>
          <SideNavList>
            {menu.lists.map(({ id, name }) => (
              <SideNavItem key={id}>
                <SideNavNextLink
                  current={pathname === `/demo/${id}`}
                  href={`/demo/${id}`}
                  icon="menu"
                >
                  {name}
                </SideNavNextLink>
              </SideNavItem>
            ))}
          </SideNavList>
        </>
      )}
    </>
  );
};

export default DemoNavigation;
