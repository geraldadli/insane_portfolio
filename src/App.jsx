import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import PortfolioOverview from "./components/PortfolioOverview";
import Projects from "./components/Projects";
import GitHubActivity from "./components/GitHubActivity";
import Research from "./components/Research";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import About from "./components/About";
import Contact from "./components/Contact";
import { projectUniverse } from "./data/projectUniverse";

const screens = {
  home: { title: "Overview", Component: PortfolioOverview },
  work: { title: "Projects", Component: Projects },
  research: { title: "Research", Component: Research },
  about: { title: "Profile", Component: About },
  skills: { title: "Skills", Component: Skills },
  certificates: { title: "Certificates", Component: Certificates },
  github: { title: "Coding activity", Component: GitHubActivity },
  contact: { title: "Contact", Component: Contact },
};

const projectDetails = new Set(projectUniverse.flatMap((group) => group.projects.map(({ id }) => id)));
const projectCategories = new Set(projectUniverse.map(({ id }) => id));
const profileSections = ["about", "skills", "certificates", "github"];

function readScreen() {
  const fragment = window.location.hash.slice(1);
  if (projectDetails.has(fragment) || projectCategories.has(fragment)) return "work";
  if (fragment.startsWith("project-")) return "research";
  return Object.hasOwn(screens, fragment) ? fragment : "home";
}

export default function App() {
  const [{ screen, hasNavigated }, setNavigation] = useState(() => ({
    screen: readScreen(),
    hasNavigated: false,
  }));
  const main = useRef(null);
  const previousScreen = useRef(null);
  const { title, Component } = screens[screen];

  useEffect(() => {
    function syncScreen() {
      const next = readScreen();
      setNavigation((current) =>
        current.screen === next ? current : { screen: next, hasNavigated: true },
      );
    }
    window.addEventListener("hashchange", syncScreen);
    window.addEventListener("popstate", syncScreen);
    return () => {
      window.removeEventListener("hashchange", syncScreen);
      window.removeEventListener("popstate", syncScreen);
    };
  }, []);

  useLayoutEffect(() => {
    const previous = previousScreen.current;
    previousScreen.current = screen;

    const fragment = window.location.hash.slice(1);
    // The project explorer scrolls to its own deep links and manages tile focus.
    if (screen === "work" && projectDetails.has(fragment)) return;

    const frame = window.requestAnimationFrame(() => {
      const paper = screen === "research" && fragment.startsWith("project-")
        ? document.getElementById(fragment)
        : null;
      if (paper) {
        paper.focus({ preventScroll: true });
        paper.scrollIntoView({ block: "start" });
      } else {
        if (previous && previous !== screen) main.current?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [screen]);

  return (
    <div className="portfolio-shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar screen={screen} title={title} />
      <main ref={main} tabIndex={-1} id="main" className="portfolio-content" aria-label={title}>
        {profileSections.includes(screen) && (
          <nav className="portfolio-profile-nav" aria-label="Profile sections">
            {profileSections.map((id) => (
              <a key={id} href={`#${id}`} aria-current={screen === id ? "page" : undefined}>
                {screens[id].title}
              </a>
            ))}
          </nav>
        )}
        <div
          key={screen}
          id={screen === "home" ? "home" : undefined}
          className={`portfolio-screen portfolio-screen-${screen}${hasNavigated ? " portfolio-screen-enter" : ""}`}
        >
          <Component />
        </div>
      </main>
    </div>
  );
}
