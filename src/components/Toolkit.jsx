import { toolGroups } from "../data/tools.js";
import "./Toolkit.css";

export default function Toolkit() {
  return (
    <section className="card toolkit">
      <span className="section-label">Toolkit</span>

      {toolGroups.map((group) => (
        <div key={group.name} className="tool-group">
          <h3 className="tool-group-name">
            <span className="dot" />
            {group.name}
          </h3>

          <ul className="tool-grid">
            {group.tools.map((tool) => (
              <li key={tool.name} className="tool">
                <span className="tool-logo" aria-hidden="true">
                  {/* Official logo if we have one, otherwise the initials */}
                  {tool.Icon ? <tool.Icon size={18} /> : tool.mark}
                </span>
                <span className="tool-name">{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}