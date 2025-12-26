// delayNode.js
import { BaseNode } from "./BaseNode";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="Delay"
      inputHandles={[`${id}-input`]}
      outputHandles={[`${id}-output`]}
    >
      <span>Delays execution</span>
    </BaseNode>
  );
};
