import type { PromptTemplate } from "../features/prompts/types";

type PromptLibraryProps = {
  prompts: PromptTemplate[];
};

export function PromptLibrary({ prompts }: PromptLibraryProps) {
  return (
    <aside className="tool-panel prompt-panel" aria-labelledby="prompt-library-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Templates</p>
          <h2 id="prompt-library-title">Quick prompts</h2>
        </div>
      </div>

      <div className="prompt-list">
        {prompts.map((prompt) => (
          <article className="prompt-card" key={prompt.id}>
            <h3>{prompt.title}</h3>
            <p>{prompt.description}</p>
            <pre>{prompt.prompt}</pre>
          </article>
        ))}
      </div>
    </aside>
  );
}
