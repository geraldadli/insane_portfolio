import { useEffect, useState } from "react";
import Icon from "./ui/Icon";

const navigation = [
  { id: "home", label: "Overview", icon: "dashboard" },
  { id: "work", label: "Projects", icon: "folder" },
  { id: "research", label: "Research", icon: "investigate" },
  { id: "about", label: "Profile", icon: "profile" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "certificates", label: "Certificates", icon: "certificate" },
  { id: "github", label: "Coding activity", icon: "pulse" },
  { id: "contact", label: "Contact", icon: "mail" },
];

const dock = [{ ...navigation[0], label: "Home" }, navigation[1], navigation[2], navigation[3], navigation[7]];

function Menu({ items, screen }) {
  return items.map(({ id, label, icon }) => (
    <a key={id} href={`#${id}`} title={label} aria-current={screen === id ? "page" : undefined}>
      <Icon name={icon} />
      <span>{label}</span>
    </a>
  ));
}

export default function Navbar({ screen, title }) {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("portfolio-experiment-theme", next);
    } catch {
      /* Keep working without storage. */
    }
  }

  return (
    <>
      <aside className="portfolio-sidebar">
        <a className="portfolio-brand" href="#home" aria-label="Gerald Adli, overview">
          Gerald Adli
        </a>
        <nav className="portfolio-sidebar-links" aria-label="Portfolio navigation">
          <Menu items={navigation} screen={screen} />
        </nav>
      </aside>
      <header className="portfolio-topbar">
        <div className="portfolio-topbar-inner">
          <span className="portfolio-current">{title}</span>
          <button
            type="button"
            className="portfolio-theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <Icon name={theme === "light" ? "moon" : "sun"} width="18" height="18" />
          </button>
        </div>
      </header>
      <nav className="portfolio-dock" aria-label="Portfolio navigation">
        <Menu items={dock} screen={screen} />
      </nav>
    </>
  );
}
