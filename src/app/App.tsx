import { CandidateBoard } from "../components/CandidateBoard";
import { PromptLibrary } from "../components/PromptLibrary";
import { candidates } from "../data/candidates";
import { promptTemplates } from "../data/promptTemplates";
import { getPipelineSummary } from "../features/candidates/candidateUtils";

export function App() {
  const summary = getPipelineSummary(candidates);

  return (
    <main className="app-shell">
      <section className="workspace-header" aria-labelledby="workspace-title">
        <div>
          <p className="eyebrow">Recruiting workspace</p>
          <h1 id="workspace-title">Today&apos;s candidate desk</h1>
          <p className="workspace-copy">
            A calm place to track active candidates, prepare outreach, and keep follow-ups from
            slipping through the cracks.
          </p>
        </div>

        <dl className="summary-grid" aria-label="Pipeline summary">
          {summary.map((item) => (
            <div className="summary-item" key={item.status}>
              <dt>{item.status}</dt>
              <dd>{item.count}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="workspace-grid" aria-label="Recruiting tools">
        <CandidateBoard candidates={candidates} />
        <PromptLibrary prompts={promptTemplates} />
      </section>
    </main>
  );
}
