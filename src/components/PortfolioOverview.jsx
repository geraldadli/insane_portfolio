import { projectUniverse } from "../data/projectUniverse";
import { otherResearch, projects as research } from "../data/projects";
import Icon from "./ui/Icon";

const allProjects = projectUniverse.flatMap(({ projects }) => projects);
const featured = allProjects.find(({ id }) => id === "sentiment-market");
const selectedProjects = ["lumina", "civic-eye"].map((id) =>
  allProjects.find((project) => project.id === id),
);
const skills = [
  ["python", "Python"],
  ["pytorch", "PyTorch"],
  ["react", "React"],
];

function TileArrow() {
  return (
    <span className="overview-tile-arrow">
      <Icon name="diagonal" width="16" height="16" />
    </span>
  );
}

export default function PortfolioOverview() {
  return (
    <section className="portfolio-overview" aria-label="Portfolio overview">
      <a className="overview-card overview-profile" href="#about">
        <div>
          <h1>Gerald Adli</h1>
          <p>Data Science &amp; Applied AI</p>
          <p className="overview-profile-detail">Building apps and studying machine learning at BINUS.</p>
        </div>
        <TileArrow />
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
          <div>
            <p>Featured project</p>
            <h2>{featured.name}</h2>
          </div>
          <TileArrow />
        </div>
      </a>

      <section className="overview-card overview-projects" aria-labelledby="overview-projects-title">
        <div className="overview-projects-head">
          <h2 id="overview-projects-title">Projects</h2>
          <a href="#work" className="overview-projects-all">
            All {allProjects.length} <Icon name="arrow" width="15" height="15" />
          </a>
        </div>
        <ul className="overview-project-list">
          {selectedProjects.map(({ id, image, poster, name, tagline }) => (
            <li key={id}>
              <a href={`#${id}`} className="overview-project-row">
                <img src={image?.src || poster} alt="" width="44" height="44" />
                <span>
                  <strong>{name}</strong>
                  <span>{tagline}</span>
                </span>
                <Icon name="arrow" width="15" height="15" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <a className="overview-card overview-widget overview-widget-research" href="#research">
        <span className="overview-widget-icon"><Icon name="investigate" /></span>
        <TileArrow />
        <div>
          <h2>Research</h2>
          <p>{research.length + otherResearch.length} studies</p>
        </div>
      </a>

      <a className="overview-card overview-widget overview-widget-skills" href="#skills">
        <span className="overview-skills-logos" aria-hidden="true">
          {skills.map(([id, name]) => (
            <img key={id} src={`/icons/skills/${id}.svg`} alt={name} width="23" height="23" />
          ))}
        </span>
        <TileArrow />
        <div>
          <h2>Skills</h2>
          <p>Python, PyTorch, React</p>
        </div>
      </a>

      <a className="overview-card overview-widget overview-widget-certificates" href="#certificates">
        <span className="overview-widget-icon"><Icon name="scan" /></span>
        <TileArrow />
        <div>
          <h2>Certificates</h2>
          <p>IBM and Meta</p>
        </div>
      </a>

      <a className="overview-card overview-widget overview-widget-contact" href="#contact">
        <span className="overview-widget-icon"><Icon name="arrow" /></span>
        <TileArrow />
        <div>
          <h2>Contact</h2>
          <p>Email or WhatsApp</p>
        </div>
      </a>
    </section>
  );
}
