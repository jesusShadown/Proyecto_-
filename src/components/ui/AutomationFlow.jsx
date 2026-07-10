import Icon from "./Icon";
import { flow } from "../../data/content";
import "./AutomationFlow.css";

/**
 * Visual principal del hero: tarjeta tipo dashboard que representa
 * el flujo "lead -> IA -> seguimiento -> reunión agendada".
 */
export default function AutomationFlow() {
  return (
    <div className="automation-flow">
      <div className="automation-flow__card card">
        <div className="automation-flow__header">
          <span className="automation-flow__dot automation-flow__dot--red" />
          <span className="automation-flow__dot automation-flow__dot--yellow" />
          <span className="automation-flow__dot automation-flow__dot--green" />
          <span className="automation-flow__header-label">{flow.eyebrow}</span>
        </div>

        <div className="automation-flow__body">
          {flow.nodes.map((node, index) => (
            <div className="automation-flow__node-wrap" key={node.label}>
              <div className="automation-flow__node">
                <div className="automation-flow__node-icon">
                  <Icon name={node.icon} size={20} />
                </div>
                <div>
                  <p className="automation-flow__node-title">{node.label}</p>
                  <p className="automation-flow__node-detail">{node.detail}</p>
                </div>
                <span className="automation-flow__status" />
              </div>
              {index < flow.nodes.length - 1 && <span className="automation-flow__connector" />}
            </div>
          ))}
        </div>
      </div>

      <div className="automation-flow__badge">
        <span className="automation-flow__badge-value">{flow.metricBadge.value}</span>
        <span className="automation-flow__badge-label">{flow.metricBadge.label}</span>
      </div>
    </div>
  );
}
