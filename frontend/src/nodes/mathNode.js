// mathNode.js
import { BaseNode } from "./BaseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      inputHandles={[`${id}-a`, `${id}-b`]}
      outputHandles={[`${id}-result`]}
      height={100}
    >
      <span>Adds two numbers</span>
    </BaseNode>
  );
};
