import { useState } from 'react';
import {
  CATEGORIES,
  FLAGSHIP_PROJECTS,
  SUPPORTING_PROJECTS,
  type ProjectCategory,
} from '../data/projects';

type FilterValue = 'All' | ProjectCategory;

export default function ProjectAtlas() {
  const [active, setActive] = useState<FilterValue>('All');

  const countFor = (cat: FilterValue) => {
    if (cat === 'All') return FLAGSHIP_PROJECTS.length + SUPPORTING_PROJECTS.length;
    return (
      FLAGSHIP_PROJECTS.filter((p) => p.category === cat).length +
      SUPPORTING_PROJECTS.filter((p) => p.category === cat).length
    );
  };

  const flagships =
    active === 'All'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === active);

  const supporting =
    active === 'All'
      ? SUPPORTING_PROJECTS
      : SUPPORTING_PROJECTS.filter((p) => p.category === active);

  return (
    <div>
      <div className="atlas-filters" role="group" aria-label="Filter projects by discipline">
        {CATEGORIES.map((cat) => {
          const isSelected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isSelected}
              className={`filter-tab ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setActive(cat)}
            >
              <span>{cat}</span>
              <span className="filter-count tabular">{countFor(cat)}</span>
            </button>
          );
        })}
      </div>

      <div key={active} className="atlas-results">
        {flagships.length > 0 && (
        <section className="atlas-group" aria-label="Flagship projects">
          <h2 className="atlas-group-title">Flagship projects</h2>

          <div className="atlas-grid">
            {flagships.map((project) => (
              <article key={project.id} className="card-surface">
                {project.accent && (
                  <img
                    src={project.accent.src}
                    alt=""
                    aria-hidden="true"
                    className={`card-accent card-accent--${project.accent.variant}`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div>
                  <div className="card-header-row">
                    <h3 className="card-title">{project.title}</h3>
                    <span className="card-date tabular">{project.date}</span>
                  </div>
                  <p className="card-summary">{project.summary}</p>
                </div>

                <div className="card-foot">
                  <p className={`card-highlight ${project.isHonour ? 'is-honour' : ''}`}>
                    {project.highlight}
                  </p>
                  <div className="card-bottom">
                    <div className="card-meta-col">
                      <span className="card-stack">{project.stack}</span>
                      {project.teammates && project.teammates.length > 0 && (
                        <span className="card-teammates">
                          {'with '}
                          {project.teammates.map((t, idx) => (
                            <span key={t.url}>
                              {idx > 0 ? ', ' : ''}
                              <a
                                href={t.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-link"
                              >
                                {t.name}
                              </a>
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                    <div className="card-links">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-link"
                          aria-label={`${link.label} — ${project.title}`}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {supporting.length > 0 && (
        <section className="atlas-group" aria-label="Additional projects">
          <h2 className="atlas-group-title">Additional projects</h2>

          <div className="card-surface ledger-shell">
            {supporting.map((item) => (
              <article key={item.id} className="ledger-row">
                <div className="ledger-row-main">
                  <div className="ledger-row-title-wrap">
                    <h3 className="ledger-row-title">{item.title}</h3>
                    <span className="ledger-row-cat">{item.category}</span>
                  </div>
                  <p className="ledger-row-summary">{item.summary}</p>
                  <p className="ledger-row-stack">{item.stack}</p>
                </div>

                <div className="ledger-row-side">
                  <span className="ledger-row-date tabular">{item.date}</span>
                  <div className="card-links">
                    {item.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-link"
                        aria-label={`${link.label} — ${item.title}`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      </div>
    </div>
  );
}
