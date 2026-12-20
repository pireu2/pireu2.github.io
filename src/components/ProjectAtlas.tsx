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
      <div className="atlas-filters" role="tablist" aria-label="Filter projects by discipline">
        {CATEGORIES.map((cat) => {
          const isSelected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`filter-tab ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setActive(cat)}
            >
              <span>{cat}</span>
              <span className="filter-count tabular">{countFor(cat)}</span>
            </button>
          );
        })}
      </div>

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
                    {project.isHonour ? (
                      <span className="rubric-pill">{project.badge}</span>
                    ) : (
                      <span className="context-label">{project.badge}</span>
                    )}
                    <span className="card-date tabular">{project.date}</span>
                  </div>
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-summary">{project.summary}</p>
                </div>

                <div className="card-foot">
                  <p className="card-metrics-line tabular">{project.metrics.join(' · ')}</p>
                  <div className="card-bottom">
                    <span className="card-stack">{project.stack}</span>
                    <div className="card-links">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-link"
                        >
                          {link.label} ↗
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
                      >
                        {link.label} ↗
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
  );
}
