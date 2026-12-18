import { useState } from "react";
import { ArrowRight, ArrowLeft, Asterisk } from "lucide-react";
import { designExamples } from "../data/designExamples";
import { Section, CodeBlock } from "./viewer/parts";
import "./DesignExample.css";

export default function DesignExample({ study, lowLevel }) {
  const [active, setActive] = useState(0);
  const { flow, decision, example, rule, check } = designExamples[study.id];
  return (
    <div className="design-body design-example">
      <div className="example-label">
        <Asterisk size={16} />
        Illustrative design
      </div>
      {lowLevel ? (
        <>
          <Section id="record" title="Example data">
            <p className="design-intro">
              A sample record for the {study.title} workflow. The values and
              field names are illustrative.
            </p>
            <CodeBlock title={study.title} lang="JSON">
              {JSON.stringify(example, null, 2)}
            </CodeBlock>
          </Section>
          <Section id="behavior" title="Processing logic">
            <p className="design-intro">{rule}</p>
          </Section>
          <Section id="test" title="Edge case">
            <p className="design-intro">{check}</p>
          </Section>
        </>
      ) : (
        <>
          <Section id="architecture" title="System architecture">
            <div
              role="group"
              aria-label="Explore the workflow"
              className="example-flow"
            >
              {flow.map(([name], i) => (
                <button
                  key={name}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                >
                  <small>0{i + 1}</small>
                  {name}
                  {i < flow.length - 1 && <ArrowRight size={18} />}
                </button>
              ))}
            </div>
            <div className="example-step">
              <div aria-live="polite">
                <h3>{flow[active][0]}</h3>
                <p>{flow[active][1]}</p>
              </div>
              <div>
                <button
                  aria-label="Previous step"
                  disabled={active === 0}
                  onClick={() => setActive(active - 1)}
                >
                  <ArrowLeft size={19} />
                </button>
                <button
                  aria-label="Next step"
                  disabled={active === flow.length - 1}
                  onClick={() => setActive(active + 1)}
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
          </Section>
          <Section id="decision" title="Design decision">
            <p className="design-intro">{decision}</p>
          </Section>
        </>
      )}
    </div>
  );
}
