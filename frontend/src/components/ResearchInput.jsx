import { useState } from "react";

export default function ResearchInput({ onSubmit, loading }) {
  const [topic, setTopic] = useState("");
  const [depth, setDepth] = useState("standard");
  const [maxSources, setMaxSources] = useState(5);

  function handleSubmit(e) {
    e.preventDefault();
    if (topic.trim().length < 3) return;
    onSubmit({
      topic: topic.trim(),
      research_depth: depth,
      max_sources: Number(maxSources),
    });
  }

  return (
    <div className="research-input-section">
      <form className="research-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="topic">What would you like to research?</label>
          <input
            id="topic"
            className="form-input"
            type="text"
            placeholder="e.g. Quantum computing applications in medicine"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={loading}
            required
            minLength={3}
          />
        </div>

        <div className="research-options">
          <div className="form-group">
            <label className="form-label" htmlFor="depth">Research Depth</label>
            <select
              id="depth"
              className="form-select"
              value={depth}
              onChange={(e) => setDepth(e.target.value)}
              disabled={loading}
            >
              <option value="quick">Quick</option>
              <option value="standard">Standard</option>
              <option value="deep">Deep</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="sources">Max Sources</label>
            <select
              id="sources"
              className="form-select"
              value={maxSources}
              onChange={(e) => setMaxSources(e.target.value)}
              disabled={loading}
            >
              {[3, 5, 7, 10, 15].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={loading || topic.trim().length < 3}
        >
          {loading ? "Researching..." : "Start Research"}
        </button>
      </form>
    </div>
  );
}
