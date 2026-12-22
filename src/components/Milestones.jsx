import { ExternalLink } from 'lucide-react';
import { MILESTONES } from '../data/portalData.js';

export default function Milestones() {
  return (
    <div className="milestone-list">
      {MILESTONES.map((ms) => (
        <article key={ms.phase} className="milestone-row">
          <div className="milestone-top">
            <span className="milestone-phase">{ms.phase}</span>
            <span className={`status-badge ${ms.status === 'done' ? 'live' : 'planned'}`}>
              {ms.statusLabel}
            </span>
          </div>
          <h3 className="milestone-title">
            {ms.url && ms.status === 'done' ? (
              <a href={ms.url} target="_blank" rel="noreferrer" className="milestone-link">
                <span>{ms.title}</span>
                <ExternalLink size={13} />
              </a>
            ) : (
              ms.title
            )}
          </h3>
          <p className="milestone-detail">{ms.detail}</p>
        </article>
      ))}
    </div>
  );
}
