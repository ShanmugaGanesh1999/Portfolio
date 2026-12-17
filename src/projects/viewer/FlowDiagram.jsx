import { Fragment } from "react";
import {
  Database,
  FileText,
  Workflow,
  Settings,
  Layers,
  User,
  MonitorCheck,
  LockKeyhole,
  Calculator,
  History,
  ChartLine,
  ShieldCheck,
  Server,
  BrainCircuit,
  ArrowRight,
  ClipboardList,
  Radio,
  Filter,
  Network,
} from "lucide-react";
import { SiApachekafka, SiPostgresql } from "react-icons/si";

const kafka = [SiApachekafka, "Kafka"];
const redis = [Layers, "Redis"];
const postgres = [SiPostgresql, "PostgreSQL"];
const flows = {
  "/rollup_summary.png": [
    "When a deal changes, Kafka sends the event to the rollup engine. The engine updates the parent account’s totals in PostgreSQL and refreshes the Redis cache.",
    [
      [Database, "CRM API"],
      [FileText, "Record event"],
      kafka,
      [Settings, "Rollup engine"],
    ],
    [redis, postgres],
  ],
  "/nio_field_validation.png": [
    "A record save triggers a check against the organization’s validation rules. A Java NIO worker evaluates the fields and returns either a valid record or an explanation of what needs fixing.",
    [
      [FileText, "Record edit"],
      [Server, "CRM API"],
      [ClipboardList, "Rule lookup"],
      [Settings, "NIO worker"],
    ],
    [
      [ShieldCheck, "Valid record"],
      [FileText, "Field error"],
    ],
  ],
  "/recent_items.png": [
    "A record view creates an activity event. A Kafka consumer groups repeated visits and updates a user’s recent records so the next read can come from Redis.",
    [
      [History, "Record view"],
      [Radio, "Activity API"],
      kafka,
      [Settings, "Consumer"],
    ],
    [redis, postgres],
  ],
  "/tax_customization.png": [
    "A calculation request identifies the organization and the items on an order. The engine applies the configured rates in order and returns a breakdown with the total.",
    [
      [ClipboardList, "Order"],
      [Server, "Tax API"],
      [Layers, "Rate lookup"],
      [Calculator, "Tax engine"],
    ],
    [
      [FileText, "Line taxes"],
      [ChartLine, "Order total"],
    ],
  ],
  "/market_data_aggregation.png": [
    "Vendor feeds use different identifiers for the same security. The pipeline normalizes each feed and resolves those identifiers before downstream systems query the data.",
    [
      [Radio, "Vendor feeds"],
      [Workflow, "Ingestion"],
      [Filter, "Normalize"],
      [Network, "ID matching"],
    ],
    [postgres, [ChartLine, "Risk analysis"]],
  ],
  "/lead_identification.png": [
    "The pipeline turns lead activity into model inputs. A conversion score informs which sales representative receives the lead and what the sales team sees in the CRM.",
    [
      [User, "New lead"],
      [Workflow, "Features"],
      [BrainCircuit, "Scoring"],
      [Settings, "Allocation"],
    ],
    [
      [User, "Sales rep"],
      [MonitorCheck, "CRM update"],
    ],
  ],
  "/access_service_mgmt.png": [
    "A campus access request passes through identity and policy checks. The authorization service evaluates the user’s permissions and returns a decision to the requesting system.",
    [
      [User, "Campus user"],
      [LockKeyhole, "Sign in"],
      [Layers, "Permissions"],
      [ShieldCheck, "Policy check"],
    ],
    [
      [MonitorCheck, "Allow"],
      [LockKeyhole, "Deny"],
    ],
  ],
};

function Node({ item }) {
  const [Glyph, title] = item;
  return (
    <div className="flow-node">
      <Glyph aria-hidden="true" strokeWidth={1.55} />
      {title}
    </div>
  );
}

export default function FlowDiagram({ name, show }) {
  const [description, nodes, outputs] = flows[name];
  return (
    <>
      <p className="design-intro">{description}</p>
      {show && (
        <div className="flow-frame">
          <div className="flow">
            {nodes.map((item, i) => (
              <Fragment key={item[1]}>
                {i !== 0 && (
                  <ArrowRight className="flow-arrow" aria-hidden="true" />
                )}
                <Node item={item} />
              </Fragment>
            ))}
            <div className="fork">
              <svg
                viewBox="0 0 70 128"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 64H20 Q32 64 32 52V16 Q32 5 43 5H68 M0 64H20 Q32 64 32 76V112 Q32 123 43 123H68 M60 1L68 5L60 9 M60 119L68 123L60 127"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
            <div className="flow-results">
              {outputs.map((item) => (
                <Node key={item[1]} item={item} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
