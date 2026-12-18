import { useState } from "react";
import { ArrowRight, ArrowLeft, Asterisk } from "lucide-react";
import { designExamples } from "../data/designExamples";
import { Section, CodeBlock } from "./viewer/parts";
import ClassBrowser from "./lld/ClassBrowser";
import { designDetails } from "../data/designDetails";
import "./DesignExample.css";

function Components({ model }) {
  const classes = model.map(([name, fields, methods]) => ({
    name,
    fields: fields.split(", ").map((name) => ({ name, visibility: "−" })),
    methods: methods.split(", ").map((name) => ({ name, visibility: "+" })),
  }));
  const relationships = model
    .slice(0, -1)
    .map(([from, , , label], i) => ({ from, to: model[i + 1][0], label }));
  return <ClassBrowser classes={classes} relationships={relationships} />;
}

function Scenario({ details, rule, check, example }) {
  const [alternate, setAlternate] = useState(false);
  return (
    <>
      <div className="example-contract">
        <code>{details.api}</code>
        <details>
          <summary>View example data</summary>
          <CodeBlock title="Example record" lang="JSON">
            {JSON.stringify(example, null, 2)}
          </CodeBlock>
        </details>
      </div>
      <div
        className="example-choices"
        role="group"
        aria-label="Request scenario"
      >
        <button aria-pressed={!alternate} onClick={() => setAlternate(false)}>
          Sample request
        </button>
        <button aria-pressed={alternate} onClick={() => setAlternate(true)}>
          Change the input
        </button>
      </div>
      <div className="example-outcome" aria-live="polite">
        <h3>{alternate ? details.variant : details.result}</h3>
        <p>{alternate ? details.outcome : rule}</p>
      </div>
      <h3 className="example-check">What to test</h3>
      <p>{check}</p>
    </>
  );
}

export default function DesignExample({ study, lowLevel }) {
  const [active, setActive] = useState(0);
  const details = designDetails[study.id];
  const { flow, decision, example, rule, check } = designExamples[study.id];
  return (
    <div className="design-body design-example">
      <div className="example-label">
        <Asterisk size={16} />
        Illustrative design
      </div>
      {lowLevel ? (
        <>
          <Section id="lld-uml" title="Class explorer">
            <Components model={details.classes} />
          </Section>
          <Section id="record" title="Request and response">
            <p className="design-intro">
              This example uses a sample endpoint and record. Compare the two
              cases to see how the system responds.
            </p>
            <Scenario {...{ details, rule, check, example }} />
          </Section>
          <Section id="behavior" title="Concurrency and consistency">
            <p className="design-intro">{details.lock}</p>
          </Section>
          <Section id="complexity" title="Time and space">
            <p className="design-intro">{details.cost}</p>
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
          <Section id="requirements" title="Requirements">
            <p className="design-intro">{details.goal}</p>
          </Section>
          <Section id="data-model" title="Data ownership">
            <p className="design-intro">{details.store}</p>
          </Section>
          <Section id="scaling" title="Scaling and recovery">
            <dl className="example-ops">
              <div>
                <dt>Under load</dt>
                <dd>{details.scale}</dd>
              </div>
              <div>
                <dt>When things fail</dt>
                <dd>{details.recover}</dd>
              </div>
            </dl>
          </Section>
          <Section id="decision" title="Design decision">
            <p className="design-intro">{decision}</p>
          </Section>
        </>
      )}
    </div>
  );
}
