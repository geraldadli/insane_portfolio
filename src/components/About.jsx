import Icon from "./ui/Icon";

export default function About() {
  return (
    <section id="about" className="portfolio-profile" aria-labelledby="about-title">
      <article className="portfolio-info-card">
        <div className="portfolio-profile-identity">
          <h1 id="about-title" className="portfolio-screen-title">Gerald Adli</h1>
          <p className="portfolio-screen-subtitle">Data Science &amp; Applied AI</p>
        </div>
        <p>I build apps and research machine learning. I’m studying Computer Science at BINUS University and graduating in 2028.</p>
        <div className="portfolio-profile-links">
          <a href="https://github.com/geraldadli" target="_blank" rel="noreferrer">
            GitHub <Icon name="diagonal" width="13" height="13" />
          </a>
          <a href="https://www.linkedin.com/in/gerald-adli" target="_blank" rel="noreferrer">
            LinkedIn <Icon name="diagonal" width="13" height="13" />
          </a>
          <a href="#contact">Contact <Icon name="arrow" width="13" height="13" /></a>
        </div>
      </article>
      <article className="portfolio-info-card">
        <h2>How I work</h2>
        <ol className="portfolio-workflow">
          <li>Find a problem</li>
          <li>Build a solution</li>
          <li>Test the result</li>
        </ol>
      </article>
    </section>
  );
}
