// llmNode.js
import { BaseNode } from "./BaseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      inputHandles={[`${id}-system`, `${id}-prompt`]}
      outputHandles={[`${id}-response`]}
      height={100}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
};
