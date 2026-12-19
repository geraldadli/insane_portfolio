import { projectUniverse } from "../data/projectUniverse";
import { otherResearch, projects as research } from "../data/projects";
import Icon from "./ui/Icon";

const allProjects = projectUniverse.flatMap(({ projects }) => projects);
const featured = allProjects.find(({ id }) => id === "sentiment-market");
const selectedProjects = ["lumina", "civic-eye"].map((id) =>
  allProjects.find((project) => project.id === id),
);
const skills = ["python", "pytorch", "react"];
const researchCount = research.length + otherResearch.length;

export default function PortfolioOverview() {
  return (
    <section className="portfolio-overview" aria-label="Portfolio overview">
      <a className="overview-card overview-profile" href="#about">
        <div className="overview-profile-copy">
          <h1>Gerald Adli</h1>
          <p>Data Science &amp; Applied AI</p>
        </div>
        <span className="overview-profile-art" aria-hidden="true" />
      </a>

      <a className="overview-card overview-feature" href={`#${featured.id}`}>
        <div className="overview-feature-media" aria-hidden="true">
          <img
            className="overview-feature-web"
            src={featured.previews.web.image}
            width={featured.previews.web.width}
            height={featured.previews.web.height}
            alt=""
          />
          <img
            className="overview-feature-mobile"
            src={featured.previews.mobile.image}
            width={featured.previews.mobile.width}
            height={featured.previews.mobile.height}
            alt=""
          />
        </div>
        <div className="overview-feature-body">
          <h2>{featured.name}</h2>
          <Icon name="arrow" width="19" height="19" />
        </div>
      </a>

      <section className="overview-card overview-projects" aria-labelledby="overview-projects-title">
        <div className="overview-projects-head">
          <h2 id="overview-projects-title">Projects</h2>
          <a href="#work" className="overview-projects-all" aria-label={`View all ${allProjects.length} projects`}>
            View all
          </a>
        </div>
        <ul className="overview-project-list">
          {selectedProjects.map(({ id, image, poster, name }) => (
            <li key={id}>
              <a href={`#${id}`} className="overview-project-row">
                <img src={image?.src || poster} alt="" width="44" height="44" />
                <span>{name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav className="overview-card overview-shortcuts" aria-label="Portfolio highlights">
        <a className="overview-shortcut overview-shortcut-research" href="#research">
          <span className="overview-shortcut-icon"><Icon name="investigate" /></span>
          <span className="overview-shortcut-label">
            Research <small>{researchCount} {researchCount === 1 ? "study" : "studies"}</small>
          </span>
        </a>
        <a className="overview-shortcut" href="#skills">
          <span className="overview-skills-logos" aria-hidden="true">
            {skills.map((id) => (
              <img key={id} src={`/icons/skills/${id}.svg`} alt="" width="23" height="23" />
            ))}
          </span>
          <span className="overview-shortcut-label">Skills</span>
        </a>
        <a className="overview-shortcut overview-shortcut-certificates" href="#certificates">
          <span className="overview-shortcut-icon"><Icon name="certificate" /></span>
          <span className="overview-shortcut-label">
            Certificates <small>IBM and Meta</small>
          </span>
        </a>
      </nav>
    </section>
  );
}
