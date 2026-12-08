import "/features/header/header.css";
import { useWindowWidth } from "common/utils/useWindowWidth";
import { useState } from "react";
import { HeaderNavLinkItems } from "features/header/HeaderNavLinkItems";

export const Header = () => {
  const windowWidth = useWindowWidth();

  const [isMenuExpanded, setIsMenuExpanded] = useState(false);

  return (
    <>
      {windowWidth > 600 ? (
        <header className="appHeader appHeaderLarge">
          <p>
            Erwan Renon
            <br /> Software Engineering
          </p>
          <nav>
            <ul className="appHeaderLinks">
              <HeaderNavLinkItems />
            </ul>
          </nav>
        </header>
      ) : (
        <header>
          <div className="appHeader appHeaderSmall">
            <p>Erwan Renon Software Engineering</p>
          </div>
          <button
            aria-expanded={isMenuExpanded ? "true" : "false"}
            className={`appHeaderButton${isMenuExpanded ? " appHeaderButtonExpanded" : ""}`}
            onClick={() => {
              setIsMenuExpanded(!isMenuExpanded);
            }}
          >
            {isMenuExpanded ? "▾ " : "▸ "}
            {"Menu"}
          </button>
          {isMenuExpanded ? (
            <div className="appHeader appHeaderSmall">
              <ul className="appHeaderLinks appHeaderLinksSmall marginTop1 marginBottom1">
                <HeaderNavLinkItems />
              </ul>
            </div>
          ) : null}
        </header>
      )}
    </>
  );
};
