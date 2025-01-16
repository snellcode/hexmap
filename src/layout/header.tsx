import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faGear } from "@fortawesome/free-solid-svg-icons";
import { LayoutMenu } from "./menu";
import { LayoutSettings } from "./settings";

export const LayoutHeader = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const onClickMenu = () => {
    setShowMenu(!showMenu);
  };
  const onClickSettings = () => {
    // if you want to show the default settings menu
    // setShowSettings(!showSettings);
    const element = document.querySelectorAll(".game")[0];
    element.classList.toggle("hide-menu");
  };

  // close menu / settings when clicking outside
  useEffect(() => {
    const func = ({ target }) => {
      if (!target.closest(".toggle-menu") && !target.closest(".layout-menu")) {
        setShowMenu(false);
      }
      if (
        !target.closest(".toggle-settings") &&
        !target.closest(".layout-settings")
      ) {
        setShowSettings(false);
      }
    };
    document.addEventListener("click", func);
    return () => {
      document.removeEventListener("click", func);
    };
  }, []);

  return (
    <>
      <header className="layout-header">
        <div className="left">
          <button
            type="button"
            className="button-link toggle-menu"
            onClick={onClickMenu}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
        <h1 className="logo">
          <a href="/">Hexmap</a>
        </h1>

        <div className="right">
          <button
            type="button"
            className="button-link toggle-settings"
            onClick={onClickSettings}
          >
            <FontAwesomeIcon icon={faGear} />
          </button>
        </div>
      </header>
      <LayoutMenu show={showMenu} setShow={setShowMenu} className="header" />
      <LayoutSettings
        show={showSettings}
        setShow={setShowSettings}
        className="header"
      />
    </>
  );
};
