import Icon from "./ui/Icon";

const channels = [
  { name: "Email", detail: "geraldadli4@gmail.com", href: "mailto:geraldadli4@gmail.com", icon: "mail" },
  { name: "WhatsApp", detail: "+62 822 6883 8232", href: "https://wa.me/6282268838232", icon: "chat", external: true },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <header className="portfolio-detail-header">
        <h2 id="contact-title" className="portfolio-screen-title">Contact</h2>
        <p className="portfolio-screen-subtitle">Have a project or research idea? Get in touch.</p>
      </header>
      <div className="portfolio-info-grid">
        {channels.map(({ name, detail, href, icon, external }) => (
          <a
            key={name}
            className="portfolio-info-card portfolio-contact-option"
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
          >
            <span className="portfolio-contact-icon"><Icon name={icon} /></span>
            <span><strong>{name}</strong><small>{detail}</small></span>
            <Icon name="diagonal" width="16" height="16" />
            {external && <span className="sr-only">(opens in a new tab)</span>}
          </a>
        ))}
      </div>
    </section>
  );
}
