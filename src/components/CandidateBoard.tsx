import { useMemo, useState } from "react";
import type { Candidate } from "../features/candidates/types";
import { filterCandidates } from "../features/candidates/candidateUtils";

type CandidateBoardProps = {
  candidates: Candidate[];
};

export function CandidateBoard({ candidates }: CandidateBoardProps) {
  const [query, setQuery] = useState("");
  const visibleCandidates = useMemo(() => filterCandidates(candidates, query), [candidates, query]);

  return (
    <section className="tool-panel" aria-labelledby="candidate-board-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Pipeline</p>
          <h2 id="candidate-board-title">Candidate board</h2>
        </div>
        <label className="search-field">
          <span>Search candidates</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, role, company, skill"
          />
        </label>
      </div>

      <div className="candidate-list" aria-live="polite">
        {visibleCandidates.map((candidate) => (
          <article className="candidate-card" key={candidate.id}>
            <div>
              <h3>{candidate.name}</h3>
              <p>{candidate.role}</p>
            </div>
            <span className="status-pill">{candidate.status}</span>
            <dl>
              <div>
                <dt>Company</dt>
                <dd>{candidate.company}</dd>
              </div>
              <div>
                <dt>Next step</dt>
                <dd>{candidate.nextStep}</dd>
              </div>
              <div>
                <dt>Skills</dt>
                <dd>{candidate.skills.join(", ")}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
