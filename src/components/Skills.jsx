import Icon from "./ui/Icon";

const groups = [
  {
    title: "Python & notebooks",
    tools: [
      ["Python", "python", "Data analysis and automation"],
      ["Jupyter Notebook", "jupyter", "Notebooks and experiments"],
    ],
  },
  {
    title: "Machine learning",
    tools: [
      ["PyTorch", "pytorch", "Deep learning"],
      ["TensorFlow / Keras", "tensorflow", "Deep learning"],
      ["scikit-learn", "scikitlearn", "Machine learning"],
    ],
    additional: ["timm", "Ultralytics YOLO", "SHAP"],
  },
  {
    title: "Data & visualization",
    tools: [
      ["pandas", "pandas", "Data analysis"],
      ["NumPy", "numpy", "Numerical computing"],
    ],
    additional: ["Matplotlib", "Seaborn"],
  },
  {
    title: "Cloud notebooks",
    tools: [
      ["Kaggle", "kaggle", "Datasets and notebooks"],
      ["Google Colab", "googlecolab", "Cloud computing"],
    ],
  },
  {
    title: "Web development",
    tools: [["React", "react", "Frontend development"]],
  },
];

const focusAreas = [
  "Computer vision",
  "Deep reinforcement learning",
  "Medical imaging",
  "Time-series forecasting",
  "Model evaluation & interpretability",
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <header className="portfolio-detail-header">
        <h2 id="skills-title" className="portfolio-screen-title">Skills &amp; tools</h2>
      </header>
      <div className="portfolio-info-grid">
        {groups.map(({ title, tools, additional }) => (
          <article className="portfolio-info-card" key={title}>
            <h3>{title}</h3>
            <ul className="portfolio-skill-tools">
              {tools.map(([name, logo, role]) => (
                <li key={name}>
                  <img src={`/icons/skills/${logo}.svg`} alt="" width="38" height="38" loading="lazy" />
                  <div>
                    <strong>{name}</strong>
                    <small>{role}</small>
                  </div>
                </li>
              ))}
            </ul>
            {additional && (
              <ul className="portfolio-skill-tags">
                {additional.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            )}
          </article>
        ))}
        <article className="portfolio-info-card">
          <h3>Focus areas</h3>
          <ul className="portfolio-skill-tags">
            {focusAreas.map((area) => <li key={area}>{area}</li>)}
          </ul>
          <ul className="portfolio-skill-tools">
            <li>
              <span className="portfolio-contact-icon"><Icon name="profile" /></span>
              <div>
                <strong>Leadership &amp; communication</strong>
                <small>Keeping teams organized and sharing ideas clearly.</small>
              </div>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
