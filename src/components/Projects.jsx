import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projectUniverse } from "../data/projectUniverse";
import useMediaQuery from "../hooks/useMediaQuery";
import Icon from "./ui/Icon";
import ViewportVideo from "./ui/ViewportVideo";

const entries = projectUniverse.flatMap((group) =>
  group.projects.map((project) => ({ group, project })),
);
const entriesById = new Map(entries.map((entry) => [entry.project.id, entry]));
const groupsById = new Map(projectUniverse.map((group) => [group.id, group]));
const featuredEntry = entries.find(({ project }) =>
  project.previews?.mobile && project.previews?.web,
) ?? entries[0];
const modes = [
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
];
const compactQuery = "(max-width: 48rem)";

function readLocation() {
  const id = window.location.hash.slice(1);
  const origin = window.history.state?.projectOrigin;
  return { id, origin: origin?.projectId === id ? origin : null };
}

function canFollow(event) {
  return !event.defaultPrevented && event.button === 0
    && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey;
}

function reveal(element, block = "start") {
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block });
}

function restoreTile(origin) {
  const tile = document.getElementById(`project-tile-${origin.projectId}`);
  if (!tile) return false;
  tile.focus({ preventScroll: true });
  window.scrollTo({ top: origin.scrollY, behavior: "instant" });
  tile.scrollIntoView({ block: "nearest" });
  return true;
}

function ProjectTiles({ visible, selectedId, onSelect }) {
  return (
    <ul className="project-tiles">
      {visible.map(({ project }) => {
        const thumbnail = project.image?.src || project.previews?.web?.image
          || project.poster || project.previews?.mobile?.image;
        return (
          <li key={project.id}>
            <a
              id={`project-tile-${project.id}`}
              href={`#${project.id}`}
              className="project-tile"
              data-project={project.id}
              aria-current={selectedId === project.id ? "true" : undefined}
              onClick={(event) => onSelect(event, project.id)}
            >
              <span className="project-tile-media" aria-hidden="true">
                {thumbnail ? (
                  <img src={thumbnail} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className="project-tile-icon"><Icon name={project.icon} /></span>
                )}
              </span>
              <span className="project-tile-name">{project.name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function PreviewTabs({ projectId, mode, setMode }) {
  function selectByKey(event) {
    const otherMode = mode === "mobile" ? "web" : "mobile";
    const next = {
      ArrowLeft: otherMode,
      ArrowRight: otherMode,
      Home: "mobile",
      End: "web",
    }[event.key];
    if (!next) return;

    event.preventDefault();
    setMode(next);
    document.getElementById(`${projectId}-tab-${next}`)?.focus();
  }

  return (
    <div className="project-preview-tabs" role="tablist" aria-label="Preview layout" onKeyDown={selectByKey}>
      {modes.map(({ id, label }) => (
        <button
          key={id}
          id={`${projectId}-tab-${id}`}
          type="button"
          className="project-preview-tab"
          role="tab"
          aria-selected={mode === id}
          aria-controls={`${projectId}-preview`}
          tabIndex={mode === id ? 0 : -1}
          onClick={() => setMode(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function ProjectPreview({ project }) {
  const available = modes.filter(({ id }) => project.previews?.[id]);
  const [mode, setMode] = useState(available[0]?.id);
  const hasTabs = available.length === 2;
  const capture = project.previews?.[mode];
  const image = capture || project.image;
  const imageSrc = capture?.image ?? project.image?.src;
  const useImage = Boolean(capture || (imageSrc && !project.video && !project.trailer));
  const label = available.length === 1
    ? `${available[0].label} preview`
    : project.previewLabel || (project.trailer ? "Official trailer" : "Project preview");

  if (!useImage && !project.video && !project.trailer) return null;

  return (
    <div className="project-preview">
      <div className="project-preview-toolbar">
        {hasTabs ? (
          <PreviewTabs projectId={project.id} mode={mode} setMode={setMode} />
        ) : (
          <p className="project-preview-label">{label}</p>
        )}
        {useImage && (
          <a className="project-preview-fullsize" href={imageSrc} target="_blank" rel="noreferrer">
            Full size <Icon name="diagonal" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
      <div
        className="project-preview-viewport"
        id={hasTabs ? `${project.id}-preview` : undefined}
        role={hasTabs ? "tabpanel" : undefined}
        aria-labelledby={hasTabs ? `${project.id}-tab-${mode}` : undefined}
        tabIndex={hasTabs ? 0 : undefined}
      >
        <figure className="project-preview-frame" data-mode={mode || "overview"}>
          {useImage ? (
            <img
              src={imageSrc}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
          ) : project.video ? (
            <ViewportVideo
              src={project.video}
              poster={project.poster}
              width="1280"
              height="720"
              aria-label={`${project.name} video preview`}
            >
              <a href={project.video}>Download the {project.name} video</a>
            </ViewportVideo>
          ) : (
            <iframe
              className="project-trailer"
              src={project.trailer.embed}
              title={`${project.name} official trailer`}
              width="1280"
              height="720"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
          {useImage && image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      </div>
    </div>
  );
}

function ExternalAction({ href, children }) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {children} <Icon name="diagonal" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function ProjectDetail({ entry, backHref, onBack }) {
  const { project, group } = entry;
  const { award } = project;
  const hasMedia = Boolean(project.image?.src || project.video || project.trailer
    || project.previews?.mobile || project.previews?.web);
  return (
    <article id={project.id} className="project-detail" aria-labelledby={`${project.id}-title`}>
      <div className="project-detail-header">
        <a className="project-detail-back" href={backHref} onClick={onBack}>
          <Icon name="arrow" /> Back to projects
        </a>
        <p className="project-detail-kicker">{group.name}</p>
        <h3 id={`${project.id}-title`} className="project-detail-heading" tabIndex={-1}>
          {project.name}
        </h3>
        <p className="project-detail-meta">{project.tagline}</p>
      </div>
      <ProjectPreview project={project} />
      {(project.href || project.trailer || (project.previews && project.video)) && (
        <div className="project-detail-actions">
          {project.href && (
            <ExternalAction href={project.href}>{project.actionLabel || "Open demo"}</ExternalAction>
          )}
          {project.trailer && <ExternalAction href={project.trailer.href}>Watch trailer</ExternalAction>}
          {project.previews && project.video && (
            <ExternalAction href={project.video}>Watch project video</ExternalAction>
          )}
        </div>
      )}
      <details className="project-detail-more" open={!hasMedia}>
        <summary>
          {award ? "Details and award" : "Project details"}
          <Icon name="down" />
        </summary>
        <div className="project-detail-more-body">
          <p className="project-detail-copy">{project.description}</p>
          <ol className="project-detail-flow" aria-label={`${project.name} workflow`}>
            {project.flow.map((step) => <li key={step}>{step}</li>)}
          </ol>
          {project.foundation && (
            <dl className="project-detail-facts">
              <div>
                <dt>Current work</dt>
                <dd>{project.foundation}</dd>
              </div>
              <div>
                <dt>Future goal</dt>
                <dd>{project.outlook}</dd>
              </div>
            </dl>
          )}
          {award && (
            <figure className="project-detail-award">
              <a
                href={award.photo}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.name} award photo (opens in a new tab)`}
              >
                <img src={award.photo} alt={award.alt} width="1280" height="960" loading="lazy" decoding="async" />
              </a>
              <figcaption>
                <h4>{award.title}</h4>
                <p>{award.event}</p>
              </figcaption>
            </figure>
          )}
        </div>
      </details>
    </article>
  );
}

export default function Projects() {
  const [location, setLocation] = useState(readLocation);
  const compact = useMediaQuery(compactQuery);
  const previousLocation = useRef(null);
  const pendingAction = useRef(null);
  const projectInUrl = entriesById.get(location.id);
  const groupId = projectInUrl
    ? location.origin?.groupId ?? "work"
    : groupsById.has(location.id) ? location.id : "work";
  const visible = groupId === "work"
    ? entries
    : entries.filter(({ group }) => group.id === groupId);
  const selected = projectInUrl || (groupId === "work" ? featuredEntry : visible[0]);

  useEffect(() => {
    function syncLocation() {
      const next = readLocation();
      setLocation((current) => current.id === next.id ? current : next);
    }
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, []);

  useLayoutEffect(() => {
    const previous = previousLocation.current;
    const action = pendingAction.current;
    previousLocation.current = location;
    pendingAction.current = null;

    if (entriesById.has(location.id)) {
      function showProject() {
        const heading = document.getElementById(`${location.id}-title`);
        if (window.matchMedia(compactQuery).matches) {
          heading?.focus({ preventScroll: true });
          document.getElementById(location.id)?.scrollIntoView({ block: "start" });
        } else {
          reveal(heading, action === "open" ? "nearest" : "start");
        }
      }

      if (!action) {
        const frame = window.requestAnimationFrame(showProject);
        return () => window.cancelAnimationFrame(frame);
      }
      showProject();
    } else if (action === "back") {
      if (!previous?.origin || !restoreTile(previous.origin)) {
        reveal(document.getElementById("work-title"));
      }
    } else if (!action && previous?.origin?.groupId === (location.id || "work")) {
      // Let the browser finish restoring the previous history entry before moving focus.
      const frame = window.requestAnimationFrame(() => restoreTile(previous.origin));
      return () => window.cancelAnimationFrame(frame);
    }
  }, [location]);

  function navigate(id, action, origin = null) {
    pendingAction.current = action;
    if (location.id !== id) {
      window.history.pushState({ ...window.history.state, projectOrigin: origin }, "", `#${id}`);
    }
    setLocation(readLocation());
  }

  function selectProject(event, projectId) {
    if (!canFollow(event)) return;
    event.preventDefault();
    navigate(projectId, "open", { projectId, groupId, scrollY: window.scrollY });
  }

  function selectGroup(event, id) {
    if (!canFollow(event)) return;
    event.preventDefault();
    navigate(id, "filter");
  }

  function backToProjects(event) {
    if (!canFollow(event)) return;
    event.preventDefault();
    navigate(groupId, "back");
  }

  return (
    <section id="work" className="container project-explorer" aria-labelledby="work-title"
      data-mobile-detail={Boolean(projectInUrl)}>
      <div className="project-explorer-header">
        <h2 id="work-title" tabIndex={-1}>Projects<span className="accent">.</span></h2>
      </div>
      <div className="project-explorer-layout">
        <div className="project-library">
          <div className="project-library-header">
            <nav className="project-filters" aria-label="Project categories">
              <a className="project-filter" href="#work"
                aria-current={groupId === "work" ? "true" : undefined}
                onClick={(event) => selectGroup(event, "work")}>
                All projects
              </a>
              {projectUniverse.map((group) => (
                <a className="project-filter" id={group.id} key={group.id} href={`#${group.id}`}
                  aria-current={groupId === group.id ? "true" : undefined}
                  onClick={(event) => selectGroup(event, group.id)}>
                  {group.name}
                </a>
              ))}
            </nav>
          </div>
          <ProjectTiles visible={visible} selectedId={compact ? undefined : selected.project.id}
            onSelect={selectProject} />
        </div>
        <ProjectDetail key={selected.project.id} entry={selected} backHref={`#${groupId}`} onBack={backToProjects} />
      </div>
    </section>
  );
}
