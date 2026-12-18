import { useState } from "react";
import { Box, ChevronRight, ArrowRight, FileCode2 } from "lucide-react";
export default function ClassBrowser({
  classes,
  relationships,
  files = {},
  onOpen,
}) {
  const [selectedName, select] = useState(classes[0].name);
  const current = classes.find((c) => c.name === selectedName) ?? classes[0];
  const file = Object.keys(files).find(
    (name) =>
      name.split(".")[0] === current.name ||
      files[name].code
        .split("\n")
        .some((line) => line.match(/^class (\w+)/)?.[1] === current.name),
  );
  function link(name) {
    const cls = classes.find((c) => c.name === name);
    return cls && cls !== current ? (
      <button onClick={() => select(cls.name)}>{name}</button>
    ) : (
      <span>{name}</span>
    );
  }
  const relations = relationships.filter((r) =>
    [r.from, r.to].includes(current.name),
  );
  return (
    <>
      <p className="design-intro">
        Select a class to see its fields, methods and relationships.
        {onOpen &&
          " Open the linked source file to read the example implementation."}
      </p>
      <div className="class-browser">
        <div className="class-menu" role="group" aria-label="Classes">
          {classes.map((cls) => (
            <button
              aria-pressed={current === cls}
              key={cls.name}
              onClick={() => select(cls.name)}
            >
              <Box size={17} />
              {cls.name}
              <ChevronRight size={15} />
            </button>
          ))}
        </div>
        <div className="class-detail" aria-live="polite">
          <small>{current.stereotype || "Class"}</small>
          <h3>{current.name}</h3>
          {["fields", "methods"].map(
            (key) =>
              current[key].length > 0 && (
                <div key={key}>
                  <h4>{key}</h4>
                  {current[key].map(({ name, visibility }, i) => (
                    <code key={i}>
                      <b>{visibility}</b>
                      {name}
                    </code>
                  ))}
                </div>
              ),
          )}
          {relations.length > 0 && (
            <div>
              <h4>Relationships</h4>
              {relations.map(({ from, to, label }, i) => (
                <div className="relation" key={i}>
                  {link(from)} <i>{label}</i>
                  <ArrowRight size={15} /> {link(to)}
                </div>
              ))}
            </div>
          )}
          {file && (
            <a className="source" href="#lld-code" onClick={() => onOpen(file)}>
              <FileCode2 size={17} />
              {file}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
