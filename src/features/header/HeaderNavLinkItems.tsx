import { useWindowWidth } from "common/utils/useWindowWidth";
import { HeaderNavLink } from "features/header/HeaderNavLink";
import { useMatch } from "react-router-dom";

export const HeaderNavLinkItems = () => {
  const matchesArticles = useMatch("/articles/*");
  const matchesPlayground = useMatch("/playground/*");
  const matchesSettings = useMatch("/settings/*");

  const windowWidth = useWindowWidth();

  const isSmallScreen = windowWidth < 600;

  return (
    <>
      <li
        key="articles"
        className={
          isSmallScreen
            ? "appHeaderLinkItemSmall appHeaderLinkItemSmall1"
            : undefined
        }
      >
        <HeaderNavLink
          content="Articles"
          href="/articles"
          isMatch={!!matchesArticles}
        />
      </li>
      <li
        key="playground"
        className={
          isSmallScreen
            ? "appHeaderLinkItemSmall appHeaderLinkItemSmall2"
            : undefined
        }
      >
        <HeaderNavLink
          content="Playground"
          href="/playground"
          isMatch={!!matchesPlayground}
        />
      </li>
      <li
        key="settings"
        className={
          isSmallScreen
            ? "appHeaderLinkItemSmall appHeaderLinkItemSmall3"
            : undefined
        }
      >
        <HeaderNavLink
          content="Settings"
          href="/settings"
          isMatch={!!matchesSettings}
        />
      </li>
    </>
  );
};
