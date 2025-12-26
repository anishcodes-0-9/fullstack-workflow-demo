// textNode.js
import { useState, useRef, useEffect, useMemo } from "react";
import { BaseNode } from "./BaseNode";

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currText]);

  // Extract variables from text
  const inputHandles = useMemo(() => {
    const variables = new Set();
    let match;

    while ((match = VARIABLE_REGEX.exec(currText)) !== null) {
      variables.add(match[1]);
    }

    return Array.from(variables).map((variable) => `${id}-${variable}`);
  }, [currText, id]);

  return (
    <BaseNode
      title="Text"
      inputHandles={inputHandles}
      outputHandles={[`${id}-output`]}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          style={{
            resize: "none",
            overflow: "hidden",
          }}
        />
      </label>
    </BaseNode>
  );
};
