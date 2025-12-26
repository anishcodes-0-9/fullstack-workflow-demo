// mergeNode.js
import { BaseNode } from "./BaseNode";

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      title="Merge"
      inputHandles={[`${id}-left`, `${id}-right`]}
      outputHandles={[`${id}-merged`]}
    >
      <span>Merges two inputs</span>
    </BaseNode>
  );
};
