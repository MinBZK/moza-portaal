import { SideNavItem, SideNavList } from "@/components/rhc";
import SideNavNextLink from "@/components/SideNavNextLink";
import { PackagesIcon } from "@/components/icons/packagesIcon";
import { PuzzleIcon } from "@/components/icons/puzzleIcon";
import { usePersonaHref } from "@/app/(public)/_personaLink";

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
  const personaHref = usePersonaHref();
  const patternsPath = personaHref(PATTERNS_PATH);
  const demoPath = personaHref("/demo");
  const onPatterns =
    pathname === patternsPath || pathname.startsWith(`${patternsPath}/`);
  return (
    <>
      <SideNavList>
        <SideNavItem>
          <SideNavNextLink href={personaHref("/")} icon="home">
            Home
          </SideNavNextLink>
        </SideNavItem>
      </SideNavList>
      {onPatterns ? (
        <>
          <SideNavList>
            <SideNavItem>
              <SideNavNextLink href={demoPath}>
                <PuzzleIcon />
                Componenten
              </SideNavNextLink>
            </SideNavItem>
            <SideNavItem>
              <SideNavNextLink
                current={pathname === patternsPath}
                href={patternsPath}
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
                  current={pathname === `${patternsPath}/${id}`}
                  href={`${patternsPath}/${id}`}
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
              <SideNavNextLink current={pathname === demoPath} href={demoPath}>
                <PuzzleIcon />
                Componenten
              </SideNavNextLink>
            </SideNavItem>
            <SideNavItem>
              <SideNavNextLink href={patternsPath}>
                <PackagesIcon />
                Ontwerppatronen
              </SideNavNextLink>
            </SideNavItem>
          </SideNavList>
          <SideNavList>
            {menu.components.map(({ id, name }) => (
              <SideNavItem key={id}>
                <SideNavNextLink
                  current={pathname === `${demoPath}/${id}`}
                  href={`${demoPath}/${id}`}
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
                  current={pathname === `${demoPath}/${id}`}
                  href={`${demoPath}/${id}`}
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
